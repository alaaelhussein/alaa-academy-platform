<?php
/**
 * Module 08 — Queues & Déploiement
 * Exercices pratiques
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — Job avec retry et backoff
// ────────────────────────────────────────────────────────────────────────────
/*
Créer SendNewsletterJob qui :

Propriétés :
- $tries = 3
- $backoff = [60, 300, 900] (1min, 5min, 15min)
- $timeout = 60
- Queue : 'newsletters'
- $deleteWhenMissingModels = true

handle() :
- Récupère les subscribers actifs (User::where('subscribed', true))
- Pour chaque subscriber, envoie un Mailable NewsletterMail($newsletter, $user)
- Rate limit : pause de 10ms entre chaque envoi (usleep(10000))
- Mise à jour du champ $newsletter->sent_count++ à la fin

middleware() :
- Utiliser WithoutOverlapping::class avec $newsletter->id comme clé
  (évite 2 envois simultanés du même newsletter)

failed(\Throwable $e) :
- Mettre $newsletter->status = 'failed'
- Log l'erreur avec le message et le nombre de tentatives

TODO : créer app/Jobs/SendNewsletterJob.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Event + Listener avec queue
// ────────────────────────────────────────────────────────────────────────────
/*
Créer le système d'événements pour le checkout :

Event : OrderCompleted
- Propriétés : readonly Order $order

Listeners (tous implémentent ShouldQueue) :
1. SendOrderConfirmationEmail
   - Queue : 'emails'
   - Envoie un mail à $order->user avec OrderConfirmationMail

2. UpdateProductStocks
   - Queue : 'default' (synchrone si possible car critique)
   - Pour chaque item de la commande : $product->decrement('stock', $item->quantity)
   - Si stock devient négatif → lancer une StockException et marquer le job failed

3. GenerateInvoicePdf
   - Queue : 'documents'
   - Génère un PDF (simuler avec Log::info)
   - Délai de 30 secondes (on attend que le paiement soit confirmé côté banque)
   - Enregistrer le chemin du PDF dans la commande

Enregistrer dans EventServiceProvider (ou via découverte auto dans Laravel 11).

TODO : créer les fichiers Event + Listeners
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Task Scheduling avancé
// ────────────────────────────────────────────────────────────────────────────
/*
Dans routes/console.php (Laravel 11), implémenter les tâches planifiées suivantes :

1. Nettoyer les sessions expirées
   - php artisan session:clear
   - Tous les jours à 3h00
   - Ne pas lancer si déjà en cours (withoutOverlapping)

2. Générer le rapport des ventes hebdomadaires
   - Job : GenerateWeeklySalesReportJob::dispatch()
   - Tous les lundis à 8h00
   - Seulement en production : ->environments('production')
   - Sur un seul serveur (onOneServer)

3. Vérifier les stocks bas
   - Closure qui récupère les produits avec stock <= 5
   - Et envoie un email à l'admin si des produits sont en bas stock
   - Toutes les heures

4. Archiver les commandes de plus de 1 an
   - Commande Artisan : orders:archive --before=1year
   - Tous les 1er du mois à 2h00

5. Ping de santé externe
   - Http::get(config('app.health_ping_url'))
   - Toutes les 5 minutes
   - En arrière-plan (runInBackground)

TODO : configurer routes/console.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Notification multi-canal
// ────────────────────────────────────────────────────────────────────────────
/*
Créer LowStockNotification qui :

via($notifiable) :
- Toujours : 'database'
- Si l'admin a activé les emails : 'mail'
- Si l'admin a un slack_webhook_url : 'slack'

toMail($notifiable) :
- Sujet : "⚠️ Alerte stock bas — {$product->name}"
- Ligne : "Le produit {$name} n'a plus que {$stock} unités."
- Action : url vers le back-office produit
- Couleur : 'error' (bouton rouge dans le mail)

toDatabase($notifiable) :
- ['product_id', 'product_name', 'current_stock', 'threshold' => 5]

toSlack($notifiable) (optionnel bonus) :
- Utiliser le package laravel/slack-notification-channel
- Webhook URL dans $notifiable->slack_webhook_url
- Message formaté avec l'emoji ⚠️

Dispatcher la notification depuis :
- ProductObserver::updated() quand stock passe sous 5

TODO : créer app/Notifications/LowStockNotification.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Dockerfile + docker-compose production
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un Dockerfile multi-stage pour la production :

Stage 1 : "builder"
- FROM composer:2 AS builder
- Copier composer.json + lock
- composer install --no-dev --optimize-autoloader
- Copier le reste du code

Stage 2 : production
- FROM php:8.3-fpm-alpine
- Installer seulement les extensions nécessaires (pdo_mysql, redis, opcache, zip)
- Copier le résultat du builder
- Configurer opcache pour la prod (opcache.validate_timestamps=0)
- Créer l'user www-data, changer les permissions sur storage/

docker-compose.yml de production :
- Pas de volumes de code source (image seule)
- Variables d'env via .env.production
- nginx en tant que reverse proxy
- mysql avec healthcheck
- redis avec redis.conf (maxmemory 256mb, allkeys-lru)
- queue worker avec restart: unless-stopped
- scheduler : command: php artisan schedule:work

TODO : créer Dockerfile + docker-compose.prod.yml
*/
