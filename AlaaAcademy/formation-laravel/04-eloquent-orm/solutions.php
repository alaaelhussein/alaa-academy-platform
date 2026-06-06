<?php
/**
 * Module 04 — Eloquent ORM
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — Model Product + Migration
// ────────────────────────────────────────────────────────────────────────────
/*
// database/migrations/xxxx_create_products_table.php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('sku')->unique()->nullable();
    $table->text('description')->nullable();
    $table->decimal('price', 10, 2);
    $table->integer('stock')->default(0);
    $table->boolean('is_active')->default(true);
    $table->json('tags')->nullable();
    $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
    $table->timestamps();
    $table->softDeletes();
});

// app/Models/Product.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['name', 'sku', 'description', 'price', 'stock', 'is_active', 'tags', 'category_id'];

    protected $casts = [
        'price'     => 'decimal:2',
        'is_active' => 'boolean',
        'tags'      => 'array',
    ];

    // ── Accesseur ────────────────────────────────────────
    public function formattedPrice(): Attribute {
        return Attribute::get(
            fn() => number_format((float) $this->price, 2, ',', ' ') . ' €'
        );
    }

    // ── Scopes ────────────────────────────────────────────
    public function scopeActive(Builder $q): void    { $q->where('is_active', true); }
    public function scopeInStock(Builder $q): void   { $q->where('stock', '>', 0); }
    public function scopeByCategory(Builder $q, int $id): void { $q->where('category_id', $id); }

    // ── Relations ─────────────────────────────────────────
    public function category() { return $this->belongsTo(Category::class); }
    public function reviews()  { return $this->hasMany(Review::class); }

    // ── Helpers ───────────────────────────────────────────
    public function isAvailable(): bool {
        return $this->is_active && $this->stock > 0;
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — Relations + Eager Loading
// ────────────────────────────────────────────────────────────────────────────
/*
// app/Models/User.php
public function orders() { return $this->hasMany(Order::class); }

// app/Models/Order.php
public function user()  { return $this->belongsTo(User::class); }
public function items() { return $this->hasMany(OrderItem::class); }

public function total(): float {
    return $this->items->sum(fn($item) => $item->price * $item->quantity);
}

// app/Models/OrderItem.php
public function order()   { return $this->belongsTo(Order::class); }
public function product() { return $this->belongsTo(Product::class); }

// app/Models/Product.php
public function orderItems() { return $this->hasMany(OrderItem::class); }
// hasManyThrough : Product → (via order_items) → Order
public function orders() {
    return $this->hasManyThrough(Order::class, OrderItem::class, 'product_id', 'id', 'id', 'order_id');
}

// app/Http/Controllers/OrderController.php
public function index(Request $request) {
    $orders = Order::with(['items.product'])  // eager loading 2 niveaux
        ->where('user_id', $request->user()->id)
        ->latest()
        ->paginate(10);

    return view('orders.index', compact('orders'));
}
// Résultat : 2 requêtes SQL (orders + items avec produits)
// Sans with() : 1 + N requêtes (N+1 problem)
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — ProductFactory + Seeder
// ────────────────────────────────────────────────────────────────────────────
/*
// database/factories/ProductFactory.php
namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    public function definition(): array {
        return [
            'name'        => $this->faker->words(3, true),
            'description' => $this->faker->paragraph(),
            'price'       => $this->faker->randomFloat(2, 5, 200),
            'stock'       => $this->faker->numberBetween(0, 100),
            'is_active'   => true,
            'tags'        => $this->faker->randomElements(['promo', 'new', 'bestseller', 'eco'], 2),
            'category_id' => Category::factory(),
        ];
    }

    public function active(): static {
        return $this->state(['is_active' => true, 'stock' => fake()->numberBetween(1, 50)]);
    }

    public function outOfStock(): static {
        return $this->state(['stock' => 0]);
    }

    public function expensive(): static {
        return $this->state(['price' => fake()->randomFloat(2, 500, 5000)]);
    }
}

// database/seeders/DatabaseSeeder.php
public function run(): void {
    $categories = Category::factory()->count(5)->create();
    $products   = Product::factory()->count(100)->active()->recycle($categories)->create();
    Product::factory()->count(20)->outOfStock()->recycle($categories)->create();

    $users = User::factory()->count(10)->create();
    foreach ($users as $user) {
        Order::factory()
            ->count(rand(1, 3))
            ->for($user)
            ->create()
            ->each(function ($order) use ($products) {
                $items = $products->random(rand(1, 5));
                foreach ($items as $product) {
                    OrderItem::create([
                        'order_id'   => $order->id,
                        'product_id' => $product->id,
                        'quantity'   => rand(1, 3),
                        'price'      => $product->price,
                    ]);
                }
            });
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — ProductObserver
// ────────────────────────────────────────────────────────────────────────────
/*
// app/Observers/ProductObserver.php
namespace App\Observers;

use App\Models\Product;

class ProductObserver
{
    public function creating(Product $product): void {
        $categoryId = $product->category_id ?? '0';
        $product->sku = 'CAT-' . $categoryId . '-' . str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
    }

    public function updating(Product $product): void {
        if ($product->isDirty('is_active')
            && !$product->is_active
            && $product->getOriginal('is_active')
            && $product->stock > 0) {
            \Log::warning("Product #{$product->id} désactivé avec {$product->stock} unités en stock.");
        }
    }

    public function deleting(Product $product): void {
        $product->is_active = false;
        $product->saveQuietly(); // sans déclencher les autres events
        \Log::info("Product #{$product->id} soft deleted.");
    }

    public function created(Product $product): void {
        if ($product->stock === 0) {
            // RestockAlertJob::dispatch($product);
            \Log::info("Product #{$product->id} créé avec stock=0. Alerte restock.");
        }
    }
}

// Enregistrement dans AppServiceProvider::boot()
// Product::observe(ProductObserver::class);
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — Queries avancées
// ────────────────────────────────────────────────────────────────────────────
/*
use App\Models\Product;
use App\Models\Order;
use Illuminate\Support\Facades\DB;

// 1. Les 5 produits les plus commandés
$topProducts = Product::withCount('orderItems')
    ->orderByDesc('order_items_count')
    ->limit(5)
    ->get();

// 2. Produits avec stock entre 1 et 10 (alerte faible stock)
$lowStock = Product::whereBetween('stock', [1, 10])->active()->get();

// 3. Produits créés ce mois-ci avec catégorie
$newThisMonth = Product::with('category')
    ->whereMonth('created_at', now()->month)
    ->whereYear('created_at', now()->year)
    ->active()
    ->get();

// 4. CA total par catégorie
$revenueByCategory = DB::table('order_items')
    ->join('products', 'order_items.product_id', '=', 'products.id')
    ->join('categories', 'products.category_id', '=', 'categories.id')
    ->selectRaw('categories.name, SUM(order_items.price * order_items.quantity) as revenue')
    ->groupBy('categories.id', 'categories.name')
    ->orderByDesc('revenue')
    ->get();

// 5. updateOrCreate
$product = Product::updateOrCreate(
    ['name' => 'Clavier mécanique RGB'],        // critère de recherche
    [                                            // données à set/update
        'price'      => 89.99,
        'stock'      => 50,
        'is_active'  => true,
        'category_id' => 3,
    ]
);
*/
