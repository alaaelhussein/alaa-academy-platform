<?php
/**
 * Module 08 — Queues & Déploiement
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — SendNewsletterJob
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Jobs;

use App\Mail\NewsletterMail;
use App\Models\Newsletter;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable as QueueableFoundation;
use Illuminate\Queue\Middleware\WithoutOverlapping;

class SendNewsletterJob implements ShouldQueue
{
    use Queueable;

    public int   $tries   = 3;
    public array $backoff  = [60, 300, 900];
    public int   $timeout = 60;
    public bool  $deleteWhenMissingModels = true;

    public string $queue = 'newsletters';

    public function __construct(
        private readonly Newsletter $newsletter
    ) {}

    public function middleware(): array {
        return [new WithoutOverlapping("newsletter:{$this->newsletter->id}")];
    }

    public function handle(): void {
        $subscribers = User::where('subscribed', true)->get();

        foreach ($subscribers as $user) {
            \Mail::to($user->email)->send(new NewsletterMail($this->newsletter, $user));
            usleep(10_000); // 10ms entre chaque envoi
        }

        $this->newsletter->increment('sent_count');
        $this->newsletter->update(['status' => 'sent', 'sent_at' => now()]);
    }

    public function failed(\Throwable $e): void {
        $this->newsletter->update(['status' => 'failed']);
        \Log::error("Newsletter #{$this->newsletter->id} failed after {$this->attempts()} attempts: {$e->getMessage()}");
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — Event + Listeners
// ────────────────────────────────────────────────────────────────────────────
/*
// app/Events/OrderCompleted.php
namespace App\Events;

use App\Models\Order;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class OrderCompleted {
    use Dispatchable, SerializesModels;
    public function __construct(public readonly Order $order) {}
}

// app/Listeners/SendOrderConfirmationEmail.php
namespace App\Listeners;

use App\Events\OrderCompleted;
use App\Mail\OrderConfirmationMail;
use Illuminate\Contracts\Queue\ShouldQueue;

class SendOrderConfirmationEmail implements ShouldQueue
{
    public string $queue = 'emails';

    public function handle(OrderCompleted $event): void {
        \Mail::to($event->order->user->email)
            ->send(new OrderConfirmationMail($event->order));
    }
}

// app/Listeners/UpdateProductStocks.php
namespace App\Listeners;

use App\Events\OrderCompleted;
use App\Exceptions\StockException;
use Illuminate\Contracts\Queue\ShouldQueue;

class UpdateProductStocks implements ShouldQueue
{
    public string $queue = 'default';

    public function handle(OrderCompleted $event): void {
        foreach ($event->order->items as $item) {
            $product = $item->product;

            if ($product->stock < $item->quantity) {
                throw new StockException(
                    "Stock insuffisant pour #{$product->id}: {$product->stock} < {$item->quantity}"
                );
            }

            $product->decrement('stock', $item->quantity);
        }
    }
}

// app/Listeners/GenerateInvoicePdf.php
namespace App\Listeners;

use App\Events\OrderCompleted;
use Illuminate\Contracts\Queue\ShouldQueue;

class GenerateInvoicePdf implements ShouldQueue
{
    public string $queue = 'documents';
    public int    $delay = 30; // secondes

    public function handle(OrderCompleted $event): void {
        $path = "invoices/order-{$event->order->id}.pdf";
        // PDF::generateInvoice($event->order)->save(storage_path("app/{$path}"));
        \Log::info("Invoice PDF generated: {$path}");
        $event->order->update(['invoice_path' => $path]);
    }
}

// Enregistrement (app/Providers/EventServiceProvider.php ou découverte auto)
// protected $listen = [
//     OrderCompleted::class => [
//         SendOrderConfirmationEmail::class,
//         UpdateProductStocks::class,
//         GenerateInvoicePdf::class,
//     ],
// ];
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — Task Scheduling
// ────────────────────────────────────────────────────────────────────────────
/*
// routes/console.php
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Schedule;

// 1. Nettoyage sessions
Schedule::command('session:clear')
    ->dailyAt('03:00')
    ->withoutOverlapping();

// 2. Rapport ventes hebdomadaire
Schedule::job(new \App\Jobs\GenerateWeeklySalesReportJob())
    ->weeklyOn(1, '08:00')  // lundi à 8h
    ->environments('production')
    ->onOneServer();

// 3. Vérification stocks bas
Schedule::call(function () {
    $lowStockProducts = \App\Models\Product::where('stock', '<=', 5)->active()->get();

    if ($lowStockProducts->isNotEmpty()) {
        $admin = \App\Models\User::where('role', 'admin')->first();
        $admin?->notify(new \App\Notifications\LowStockSummaryNotification($lowStockProducts));
    }
})->hourly();

// 4. Archivage commandes
Schedule::command('orders:archive --before=1year')
    ->monthlyOn(1, '02:00');

// 5. Ping de santé
Schedule::call(function () {
    $url = config('app.health_ping_url');
    if ($url) Http::get($url);
})->everyFiveMinutes()->runInBackground();
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — LowStockNotification
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Notifications;

use App\Models\Product;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class LowStockNotification extends Notification implements ShouldQueue
{
    use Queueable;

    private const THRESHOLD = 5;

    public function __construct(
        private readonly Product $product
    ) {}

    public function via(object $notifiable): array {
        $channels = ['database'];

        if ($notifiable->email_notifications ?? true) {
            $channels[] = 'mail';
        }

        if (!empty($notifiable->slack_webhook_url)) {
            $channels[] = 'slack';
        }

        return $channels;
    }

    public function toMail(object $notifiable): MailMessage {
        return (new MailMessage)
            ->subject("⚠️ Alerte stock bas — {$this->product->name}")
            ->error()
            ->greeting('Alerte stock !')
            ->line("Le produit **{$this->product->name}** n'a plus que **{$this->product->stock} unités**.")
            ->line('Seuil d\'alerte : ' . self::THRESHOLD . ' unités.')
            ->action('Gérer le stock', url("/admin/products/{$this->product->id}/edit"))
            ->line('Pensez à réapprovisionner rapidement.');
    }

    public function toDatabase(object $notifiable): array {
        return [
            'product_id'    => $this->product->id,
            'product_name'  => $this->product->name,
            'current_stock' => $this->product->stock,
            'threshold'     => self::THRESHOLD,
        ];
    }
}

// Dans ProductObserver::updated()
// if ($model->isDirty('stock') && $model->stock <= 5 && $model->stock >= 0) {
//     $admin = User::where('role', 'admin')->first();
//     $admin?->notify(new LowStockNotification($model));
// }
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — Dockerfile multi-stage + docker-compose prod
// ────────────────────────────────────────────────────────────────────────────
/*
# Dockerfile (multi-stage)
FROM composer:2 AS builder
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist
COPY . .
RUN composer dump-autoload --optimize --classmap-authoritative

FROM php:8.3-fpm-alpine AS production
RUN apk add --no-cache libpng-dev libzip-dev zip libpq-dev \
    && docker-php-ext-install pdo pdo_mysql zip gd opcache

# Redis extension
RUN pecl install redis && docker-php-ext-enable redis

# Optimiser opcache pour la prod
COPY docker/php/opcache.prod.ini /usr/local/etc/php/conf.d/opcache.ini
# opcache.ini contient :
# opcache.enable=1
# opcache.validate_timestamps=0
# opcache.memory_consumption=256
# opcache.max_accelerated_files=20000

WORKDIR /var/www/app
COPY --from=builder /app .

RUN chown -R www-data:www-data /var/www/app/storage /var/www/app/bootstrap/cache \
    && chmod -R 775 /var/www/app/storage

USER www-data

# docker-compose.prod.yml
services:
  app:
    build:
      context: .
      target: production
    restart: unless-stopped
    env_file: .env.production
    depends_on:
      mysql: { condition: service_healthy }
      redis: { condition: service_started }

  nginx:
    image: nginx:1.25-alpine
    ports: ['80:80', '443:443']
    volumes:
      - ./docker/nginx/prod.conf:/etc/nginx/conf.d/default.conf:ro
      - ./public:/var/www/app/public:ro
      - ssl_certs:/etc/letsencrypt:ro
    depends_on: [app]
    restart: unless-stopped

  mysql:
    image: mysql:8.0
    env_file: .env.production
    volumes:
      - mysql_data:/var/lib/mysql
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    command: redis-server --maxmemory 256mb --maxmemory-policy allkeys-lru --appendonly yes
    volumes:
      - redis_data:/data
    restart: unless-stopped

  queue:
    build:
      context: .
      target: production
    command: php artisan queue:work redis --queue=emails,documents,newsletters,default --tries=3 --sleep=3
    env_file: .env.production
    depends_on: [app, redis]
    restart: unless-stopped

  scheduler:
    build:
      context: .
      target: production
    command: php artisan schedule:work
    env_file: .env.production
    depends_on: [app]
    restart: unless-stopped

volumes:
  mysql_data:
  redis_data:
  ssl_certs:
*/
