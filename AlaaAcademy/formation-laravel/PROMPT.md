# PROMPT — Formation Laravel Backend
## Générer `formation-laravel/` complet

Inspire-toi de `formation-python/` comme référence de structure et de qualité.
Génère **chaque fichier en entier**, complet et fonctionnel.

---

## 1. Stack & Technologies

| Outil | Version | Rôle |
|-------|---------|------|
| PHP | 8.3+ | Langage de base |
| Laravel | 11.x | Framework MVC |
| Eloquent ORM | 11.x | ORM intégré |
| Blade | 11.x | Moteur de templates |
| Laravel Sanctum | 4.x | Auth API par token |
| Laravel Breeze | 2.x | Starter auth (Blade) |
| PHPUnit | 11.x | Tests unitaires & features |
| SQLite / MySQL | — | Base de données |
| Artisan | — | CLI officielle Laravel |
| Vite + Tailwind | 5.x / 3.x | Assets front |
| Docker | — | Déploiement |
| Laravel Forge / Vapor | — | Déploiement cloud |

---

## 2. Identité visuelle

### Couleurs Laravel
```css
:root {
  --laravel:       #FF2D20;   /* rouge Laravel officiel */
  --laravel-light: #ff6b5b;
  --laravel-dark:  #cc2419;
  --laravel-bg:    rgba(255, 45, 32, 0.08);
  --php:           #8892be;   /* violet PHP officiel */
  --glow-laravel:  0 0 24px rgba(255, 45, 32, 0.28);
  --glow-php:      0 0 24px rgba(136, 146, 190, 0.22);
}
```

### Gradient titre hero
```css
background: linear-gradient(135deg, #FF2D20 0%, #ff6b5b 45%, #8892be 100%);
```

### Classes badge
```html
<span class="badge-laravel">Laravel</span>   <!-- rouge -->
<span class="badge-php">PHP 8.3</span>       <!-- violet -->
<span class="badge-eloquent">Eloquent</span> <!-- teal #14b8a6 -->
<span class="badge-blade">Blade</span>       <!-- orange #f97316 -->
<span class="badge-tip">Débutant</span>      <!-- vert -->
```

---

## 3. Arborescence complète attendue

```
formation-laravel/
├── PROMPT.md                          ← ce fichier
├── shared.css                         ← design system (couleurs Laravel)
├── shared.js                          ← animations, copy-btn, sidebar active
├── index.html                         ← page d'accueil formation (8 cards + hero)
│
├── quiz/
│   ├── data.js                        ← var QUIZ_DATA_LA = { LA01..LA08, LAFINAL }
│   ├── index.html                     ← hub QCM (4 sections)
│   └── quiz.html                      ← moteur quiz interactif
│
├── 01-php-moderne/
│   ├── cours.html                     ← cours complet (sidebar + 8 sections)
│   ├── exercices.php                  ← 6 TODO à compléter
│   ├── solutions.php                  ← solutions commentées
│   └── mini-projet/
│       ├── index.html                 ← présentation du projet
│       └── solution.php               ← solution complète
│
├── 02-laravel-fondamentaux/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/                  ← projet Laravel minimal
│           ├── routes/web.php
│           ├── app/Http/Controllers/ArticleController.php
│           └── README.md
│
├── 03-blade-vues/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── resources/views/layouts/app.blade.php
│           ├── resources/views/components/card.blade.php
│           └── README.md
│
├── 04-eloquent-orm/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── app/Models/Livre.php
│           ├── app/Models/Auteur.php
│           ├── database/migrations/
│           └── README.md
│
├── 05-middleware-auth/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── app/Http/Middleware/RoleMiddleware.php
│           ├── app/Policies/PostPolicy.php
│           └── README.md
│
├── 06-api-rest-sanctum/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── app/Http/Controllers/Api/TaskController.php
│           ├── app/Http/Resources/TaskResource.php
│           └── README.md
│
├── 07-tests-phpunit/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── tests/Feature/TaskApiTest.php
│           ├── tests/Unit/TaskTest.php
│           └── README.md
│
├── 08-queues-deploiement/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution/
│           ├── app/Jobs/SendWelcomeEmail.php
│           ├── Dockerfile
│           ├── docker-compose.yml
│           └── README.md
│
└── projet-final/
    ├── index.html                     ← présentation + endpoints + livrables
    └── solution/
        ├── app/
        │   ├── Models/               ← Post, Category, Tag, Comment, User
        │   ├── Http/
        │   │   ├── Controllers/      ← Web + API controllers
        │   │   ├── Resources/        ← API Resources
        │   │   ├── Requests/         ← Form Request validation
        │   │   └── Middleware/
        │   ├── Policies/
        │   └── Notifications/
        ├── database/
        │   ├── migrations/
        │   ├── factories/
        │   └── seeders/
        ├── routes/
        │   ├── web.php
        │   └── api.php
        ├── resources/views/
        ├── tests/
        ├── Dockerfile
        ├── docker-compose.yml
        └── README.md
```

---

## 4. shared.css — Variables et classes clés

```css
/* ── Couleurs Laravel ── */
--laravel: #FF2D20; --laravel-light: #ff6b5b; --laravel-dark: #cc2419;
--php: #8892be; --glow-laravel: 0 0 24px rgba(255,45,32,0.28);

/* ── Boutons ── */
.btn-laravel       { background: var(--laravel);  color: #fff; }
.btn-laravel:hover { background: var(--laravel-dark); }
.btn-laravel-sm    { ...même style, padding réduit }
.btn-php           { background: var(--php); color: #fff; }

/* ── Badges ── */
.badge-laravel  { background: rgba(255,45,32,0.12);  color: #FF2D20; border: 1px solid rgba(255,45,32,0.3); }
.badge-php      { background: rgba(136,146,190,0.12); color: #8892be; border: 1px solid rgba(136,146,190,0.3); }
.badge-eloquent { background: rgba(20,184,166,0.12); color: #14b8a6; border: 1px solid rgba(20,184,166,0.3); }
.badge-blade    { background: rgba(249,115,22,0.12); color: #f97316; border: 1px solid rgba(249,115,22,0.3); }

/* ── Progress bar ── */
background: linear-gradient(90deg, var(--laravel), var(--php));

/* ── Cards hover ── */
.card:hover { border-color: rgba(255,45,32,0.45); box-shadow: ..., var(--glow-laravel); }
.card.advanced:hover { border-color: rgba(136,146,190,0.45); box-shadow: ..., var(--glow-php); }
```

---

## 5. shared.js — Même structure que formation-python/shared.js

- `window.htmlEscape(str)` en tête (obligatoire pour quiz.html)
- Reveal IntersectionObserver avec staggered delay
- Copy buttons sur tous les `pre`
- Sidebar nav active on scroll
- Bouton accueil dynamique (calcul de profondeur)

---

## 6. index.html — Page d'accueil formation

### Hero
- Gradient titre : `#FF2D20 → #ff6b5b → #8892be`
- Stats : **8 modules · 90 questions · ~14h · Laravel 11**
- Sous-titre : "Architecture MVC, Eloquent ORM, Blade, Auth, Tests, Docker"

### Sections de modules
```
Fondamentaux   → modules 01, 02, 03
Intermédiaire  → modules 04, 05, 06
Avancé         → modules 07, 08
Projet Final   → 1 carte FINAL
QCM banner     → lien vers quiz/index.html
```

### Chaque carte
- Checkbox group : `data-key="01-cours"`, `"01-exercices"`, `"01-projet"`
- Btn group : `📖 Cours` + `▶ Projet` + `🧠 QCM`
- LocalStorage key : `'formation-laravel-progress'`
- 9 modules total (01–08 + final)

---

## 7. Modules — Détail complet

---

### Module 01 — PHP 8.x Moderne
**Fichier :** `01-php-moderne/cours.html`

**Sections sidebar :**
`#intro` · `#types` · `#oop` · `#match` · `#enums` · `#fibers` · `#namespaces` · `#composer`

**Contenu par section :**
1. **Intro PHP moderne** — PHP 5 → PHP 8.3, performance (JIT), typage strict, comparaison avec Python/JS
2. **Types & déclarations** — `declare(strict_types=1)`, union types `int|string`, `never`, `mixed`, nullsafe `?->`, named arguments
3. **POO avancée** — `readonly` properties, constructor promotion, interfaces, traits, `abstract`, `final`, `#[Attribute]`
4. **match & fibers** — `match()` vs `switch`, `Fiber` (coroutines PHP 8.1), `never` return type
5. **Enums** — `enum Statut: string`, backed enums, méthodes sur enum, `cases()`
6. **Namespaces & autoloading** — PSR-4, `use`, alias, `namespace App\Models`
7. **Composer** — `composer.json`, `require`, `autoload`, `scripts`, Packagist
8. **Gestion d'erreurs** — exceptions typées, `try/catch/finally`, `set_exception_handler`, SPL exceptions

**Exercices (6 TODO) :**
1. `class Produit` avec `readonly` properties, constructor promotion
2. Enum `Statut` (todo/in_progress/done) avec méthode `label(): string`
3. Fonction `match()` pour calculer TVA selon catégorie
4. Trait `Timestampable` avec `created_at` / `updated_at`
5. Interface `Serializable` + implémentation JSON
6. Fibers : générateur de séquence Fibonacci non-bloquant

**Mini-projet — CLI Task Manager**
- PHP pur, POO strict, `declare(strict_types=1)`
- `TaskRepository` + `Task` readonly class
- Stockage JSON (`tasks.json`)
- 4 commandes : `add`, `list`, `update`, `delete`
- Filtres : `--status=todo`, `--priority=high`
- Couleurs ANSI dans le terminal

---

### Module 02 — Laravel Fondamentaux
**Fichier :** `02-laravel-fondamentaux/cours.html`

**Sections sidebar :**
`#install` · `#lifecycle` · `#routing` · `#controllers` · `#request` · `#response` · `#artisan` · `#config`

**Contenu par section :**
1. **Installation** — `composer create-project laravel/laravel`, structure dossiers (`app/`, `routes/`, `resources/`, `config/`, `database/`, `storage/`), `.env`, `php artisan serve`
2. **Cycle de vie** — `public/index.php` → Kernel → Router → Middleware → Controller → Response
3. **Routing** — `Route::get/post/put/delete`, paramètres `{id}`, `Route::resource()`, named routes `route('articles.show', $article)`, `Route::prefix()`, `Route::middleware()`
4. **Controllers** — `php artisan make:controller`, resource controllers, single-action controllers, `__invoke`, dependency injection dans constructeur
5. **Request** — `$request->input()`, `$request->validate()`, `$request->file()`, `$request->user()`, `$request->is()`, `$request->header()`
6. **Response** — `response()->json()`, `redirect()`, `back()`, `with()`, `view()`, `download()`, codes HTTP
7. **Artisan** — commandes intégrées, `php artisan make:*`, `php artisan tinker`, créer une commande custom avec `make:command`
8. **Configuration** — `.env` + `config()` helper, `env()`, cache config `php artisan config:cache`, environnements

**Exercices (6 TODO) :**
1. Routes RESTful pour `ArticleController` resource
2. Validation `$request->validate()` avec messages custom en français
3. Named route + `redirect()->route('articles.show', $article)`
4. Middleware `EnsureUserIsAdmin` + enregistrement dans `bootstrap/app.php`
5. Commande Artisan `app:send-daily-digest` avec option `--dry-run`
6. `php artisan tinker` — créer 5 articles via Eloquent (exercice guidé)

**Mini-projet — API Articles CRUD**
- `ArticleController` resource complet (index/show/store/update/destroy)
- Validation `StoreArticleRequest` + `UpdateArticleRequest`
- Stockage SQLite (simple, pas de Docker requis)
- Réponse JSON : `response()->json(['data' => $articles])`
- Route `Route::apiResource('articles', ArticleController::class)`

---

### Module 03 — Blade & Vues
**Fichier :** `03-blade-vues/cours.html`

**Sections sidebar :**
`#basics` · `#layouts` · `#components` · `#directives` · `#slots` · `#stacks` · `#forms` · `#livewire`

**Contenu par section :**
1. **Basics Blade** — `{{ $var }}`, `{!! $html !!}`, commentaires `{{-- --}}`, PHP blocks `@php`, fichiers `.blade.php`
2. **Layouts** — `@extends`, `@section`, `@yield`, `@parent`, layouts avec `@layout` (Laravel 11), `resources/views/layouts/`
3. **Components** — `php artisan make:component`, anonymous components, `<x-card :title="$title">`, props, `$attributes`
4. **Directives** — `@if/@elseif/@else`, `@unless`, `@foreach/@for/@while`, `@forelse/@empty`, `@auth/@guest`, `@env`, `@can/@cannot`
5. **Slots** — slot par défaut `{{ $slot }}`, named slots `<x-slot:header>`, conditional rendering avec `$slot->isEmpty()`
6. **Stacks** — `@push('scripts')`, `@stack('scripts')`, `@prepend`, gestion CSS/JS modulaire
7. **Formulaires** — `@csrf`, `@method('PUT')`, `old('input')`, `@error`, validation affichage erreurs
8. **Intro Livewire** — composants réactifs sans JS, `php artisan make:livewire`, `wire:model`, `wire:click`

**Exercices (6 TODO) :**
1. Layout `app.blade.php` avec navbar, sidebar, footer et `@yield('content')`
2. Component `<x-alert type="success" :message="$msg">` avec variants de couleur
3. Component `<x-data-table :headers="$h" :rows="$rows">` avec slot `#actions`
4. Page liste articles avec `@forelse` + `@empty` + pagination `{{ $articles->links() }}`
5. Formulaire création article avec `@csrf`, `old()`, `@error` par champ
6. `@push('scripts')` pour chart.js uniquement sur la page dashboard

**Mini-projet — Site Vitrine Multi-pages**
- Layout master avec navbar active (`request()->routeIs()`)
- 3 pages : accueil (hero + cards), catalogue (filtres + pagination), contact (form + validation)
- Component `<x-card-projet>`, `<x-badge>`, `<x-modal>`
- Erreurs de validation affichées inline

---

### Module 04 — Eloquent ORM
**Fichier :** `04-eloquent-orm/cours.html`

**Sections sidebar :**
`#models` · `#migrations` · `#queries` · `#relations` · `#factories` · `#seeders` · `#scopes` · `#observers`

**Contenu par section :**
1. **Models** — `php artisan make:model`, conventions (table = snake_case pluriel), `$fillable`, `$guarded`, `$casts`, `$hidden`, `$appends`, accessors/mutators (`Attribute::make`)
2. **Migrations** — `php artisan make:migration`, `Schema::create/table/drop`, types colonnes, `->nullable()`, `->default()`, `->unique()`, `->index()`, `->foreignId()->constrained()->cascadeOnDelete()`
3. **Queries** — `all()`, `find()`, `findOrFail()`, `where()`, `orWhere()`, `whereIn()`, `latest()`, `orderBy()`, `paginate()`, `first()`, `firstOrCreate()`, `updateOrCreate()`, `upsert()`
4. **Relations** — `hasOne`, `hasMany`, `belongsTo`, `belongsToMany` (pivot), `hasManyThrough`, `morphTo/morphMany`, eager loading `with()`, lazy eager `load()`, N+1 problem
5. **Factories** — `php artisan make:factory`, `fake()`, `->count(10)->create()`, states `->state()`, relations `->has()`, `->for()`
6. **Seeders** — `php artisan make:seeder`, `DatabaseSeeder`, ordre des seeds, `php artisan db:seed`, `RefreshDatabase` en tests
7. **Scopes** — `scopePublished($query)`, global scopes (`SoftDeletes`), `withTrashed()`, `onlyTrashed()`
8. **Observers & Events** — `php artisan make:observer`, `creating/created/updating/updated/deleting/deleted`, model events, `dispatchesEvents`

**Exercices (6 TODO) :**
1. Migration `create_livres_table` avec toutes les colonnes + FK auteur
2. Relation `Auteur hasMany Livre` + `Livre belongsTo Auteur` + eager loading
3. Relation N:N `Livre belongsToMany Tag` avec pivot `lu_le` (timestamp)
4. `LivreFactory` avec `fake()->sentence()`, état `->epuise()` (stock = 0)
5. Scope `scopeDisponible($query)` + global scope `PublishedScope`
6. Observer `LivreObserver` : log à chaque création + soft delete

**Mini-projet — Bibliothèque**
- `Auteur`, `Livre`, `Tag` avec toutes les relations
- Migrations complètes + factories + seeders (50 livres, 10 auteurs, 15 tags)
- API CRUD `/api/livres` avec eager loading `with('auteur', 'tags')`
- Filtres : `?auteur_id=1&disponible=1&tag=roman`
- Pagination : `paginate(15)` → `{ data, current_page, last_page, total }`

---

### Module 05 — Middleware & Auth
**Fichier :** `05-middleware-auth/cours.html`

**Sections sidebar :**
`#middleware` · `#breeze` · `#sessions` · `#guards` · `#gates` · `#policies` · `#roles` · `#sanctum`

**Contenu par section :**
1. **Middleware** — `php artisan make:middleware`, `handle(Request $request, Closure $next)`, enregistrement dans `bootstrap/app.php`, middleware groupes, paramètres `auth:api`
2. **Laravel Breeze** — `composer require laravel/breeze`, `php artisan breeze:install blade`, structure générée (login/register/forgot-password/verify), personnalisation
3. **Sessions** — `session()->put/get/forget/flush`, flash data `->with('success', '...')`, `session()->has()`, CSRF protection
4. **Guards & Providers** — `auth()->guard('api')`, config `auth.php`, multiple guards (web + api), `Auth::user()`, `auth()->id()`
5. **Gates** — `Gate::define('update-post', fn(User $user, Post $post) => ...)`, `Gate::allows/denies`, `@can/@cannot` Blade, `$this->authorize()` dans controller
6. **Policies** — `php artisan make:policy`, 7 méthodes (viewAny/view/create/update/delete/restore/forceDelete), auto-discovery, `before()` pour admin
7. **Rôles** — pattern RBAC manuel, colonne `role` enum, middleware `RoleMiddleware`, `$user->hasRole()`, alternative Spatie Permission
8. **Sanctum intro** — tokens API personnels, `HasApiTokens`, `$user->createToken()`, expiration, révocation, `auth:sanctum` middleware

**Exercices (6 TODO) :**
1. Middleware `EnsureEmailIsVerified` + redirect avec flash message
2. Gate `admin-area` + Blade `@can` + controller `$this->authorize()`
3. Policy `PostPolicy` complète + `viewAny` public, `update/delete` owner seulement
4. Middleware `RoleMiddleware::class.':admin,editor'` avec paramètres
5. Sanctum : endpoint `POST /api/tokens/create` retournant `{ token, expires_at }`
6. `LoginController` avec rate limiting 5 tentatives/min (`RateLimiter::tooManyAttempts`)

**Mini-projet — Panel Admin**
- Auth complète avec Breeze (login/register/logout/profil)
- Rôles : `user`, `editor`, `admin`
- Middleware `role:admin` sur routes `/admin/*`
- Policies : `PostPolicy` (CRUD selon rôle)
- Dashboard admin : stats articles, users, commentaires
- Sanctum token pour accès API

---

### Module 06 — API REST & Sanctum
**Fichier :** `06-api-rest-sanctum/cours.html`

**Sections sidebar :**
`#architecture` · `#resources` · `#requests` · `#pagination` · `#sanctum` · `#versioning` · `#errors` · `#docs`

**Contenu par section :**
1. **Architecture REST** — conventions URL, méthodes HTTP, codes statut, stateless, `routes/api.php`, prefix `/api/v1`
2. **API Resources** — `php artisan make:resource`, `TaskResource`, `TaskCollection`, `->response()->setStatusCode(201)`, `when()`, `whenLoaded()`, `mergeWhen()`
3. **Form Requests** — `php artisan make:request StoreTaskRequest`, `authorize()`, `rules()`, `messages()`, `attributes()`, gestion erreurs `422`
4. **Pagination** — `paginate()` vs `simplePaginate()` vs `cursorPaginate()`, `PaginatedResponse` custom, `?page=2&per_page=15`
5. **Sanctum API** — `SPA authentication` vs `token authentication`, `php artisan sanctum:publish`, token abilities/scopes, `tokenCan()`, `revokeAccessToken()`
6. **Versioning** — prefix `v1`, `Route::prefix('v1')->group()`, resource versioning, deprecation headers
7. **Gestion d'erreurs** — `Handler.php` → `renderable()`, JSON error responses cohérentes, `ValidationException`, `ModelNotFoundException` → 404 auto, custom exception classes
8. **Documentation** — `darkaonline/l5-swagger` ou `scramble`, annotations, `@OA\`, générer `/api/documentation`

**Exercices (6 TODO) :**
1. `TaskResource` avec `whenLoaded('project')` + `when($this->is_overdue, ...)`
2. `StoreTaskRequest` : règles + messages FR + `authorize()` ownership
3. `TaskCollection` paginée avec méta custom `{ data, meta: {total, pages}, links }`
4. Endpoint `POST /api/v1/auth/login` retournant Sanctum token + abilities
5. Middleware `throttle:60,1` sur API + réponse 429 custom JSON
6. Exception handler : toutes les exceptions → JSON `{ error, message, code }`

**Mini-projet — API TaskManager**
- `Task`, `Project`, `User` avec Sanctum
- 12 endpoints : auth (3) + projects (4) + tasks (5)
- `TaskResource`, `ProjectResource`, `UserResource`
- Pagination + filtres `?status=todo&priority=high&page=1`
- Réponse d'erreur cohérente en JSON
- Tests Postman/curl inclus dans README

---

### Module 07 — Tests PHPUnit
**Fichier :** `07-tests-phpunit/cours.html`

**Sections sidebar :**
`#intro` · `#unit` · `#feature` · `#http` · `#database` · `#factories` · `#mocking` · `#coverage`

**Contenu par section :**
1. **Intro PHPUnit** — `php artisan test`, `tests/Unit/` vs `tests/Feature/`, `phpunit.xml`, `--filter`, `--coverage`, assertions de base
2. **Unit Tests** — `TestCase`, `setUp()`, `tearDown()`, `assertTrue/assertFalse/assertEquals/assertNull`, tester une classe PHP pure (calcul, transformation)
3. **Feature Tests** — `use RefreshDatabase`, `use WithFaker`, test cycle complet request→response→DB
4. **HTTP Tests** — `$this->get/post/put/patch/delete()`, `->assertStatus()`, `->assertJson()`, `->assertJsonPath()`, `->assertRedirect()`, `->assertSessionHas()`
5. **Database Tests** — `assertDatabaseHas/Missing/Count`, `RefreshDatabase` vs `DatabaseTransactions`, seeders en test `$this->seed()`
6. **Factories dans les tests** — `User::factory()->create()`, `->has(Task::factory()->count(3))`, `->state(['role' => 'admin'])`, `actingAs()`
7. **Mocking** — `$this->mock(MailService::class)`, `Mail::fake()`, `Queue::fake()`, `Notification::fake()`, `Event::fake()`, `Http::fake()`
8. **Coverage** — `php artisan test --coverage`, rapport HTML Xdebug/PCOV, seuil minimum `processUncoveredFiles`

**Exercices (6 TODO) :**
1. Unit test `TaskStatusTest` : tester la méthode `isOverdue()` du model
2. Feature test `POST /api/tasks` : création, validation 422, auth 401
3. `assertDatabaseHas` après `DELETE /api/tasks/{id}` (soft delete vérifié)
4. `Mail::fake()` — vérifier qu'un mail de bienvenue est envoyé à l'inscription
5. `actingAs($admin)` + test que l'admin peut supprimer n'importe quelle tâche
6. Test de pagination : `GET /api/tasks?per_page=5` → vérifier `meta.last_page`

**Mini-projet — Suite de tests complète**
- 20+ tests couvrant l'API du module 06
- Unit tests : models, helpers, policies
- Feature tests : tous les endpoints avec auth
- `Mail::fake()`, `Queue::fake()`, `Notification::fake()`
- Coverage ≥ 80%
- CI config GitHub Actions : `php artisan test --coverage`

---

### Module 08 — Queues, Events & Déploiement
**Fichier :** `08-queues-deploiement/cours.html`

**Sections sidebar :**
`#jobs` · `#events` · `#notifications` · `#scheduling` · `#docker` · `#forge` · `#horizon` · `#checklist`

**Contenu par section :**
1. **Jobs & Queues** — `php artisan make:job`, `dispatch()`, `->onQueue('emails')`, `->delay(now()->addMinutes(5))`, drivers (database, Redis, SQS), `php artisan queue:work`, retry, `$tries`, `$timeout`
2. **Events & Listeners** — `php artisan make:event UserRegistered`, `make:listener SendWelcomeEmail --event=UserRegistered`, `EventServiceProvider`, `$this->event->user`, queued listeners
3. **Notifications** — `php artisan make:notification`, `via(['mail', 'database'])`, `toMail()`, `toDatabase()`, `$user->notify()`, `Notification::send()`, notifications temps réel (Broadcasting)
4. **Scheduling** — `bootstrap/app.php` scheduleUsing, `->command('report:daily')->dailyAt('08:00')`, `->everyMinute()`, `->withoutOverlapping()`, `->runInBackground()`, cron setup
5. **Docker** — `Dockerfile` multi-stage PHP-FPM + Nginx, `docker-compose.yml` (app + nginx + mysql + redis), `.env.docker`, `php artisan optimize` dans entrypoint
6. **Laravel Forge / Vapor** — Forge : serveur Nginx + déploiement Git automatique, Vapor : serverless AWS Lambda, `vapor deploy`, variables d'env, domaines
7. **Horizon & Redis** — `composer require laravel/horizon`, `php artisan horizon`, dashboard `/horizon`, supervision des queues, métriques, alertes
8. **Checklist Production** — `APP_ENV=production`, `APP_DEBUG=false`, `php artisan optimize`, HTTPS, headers sécurité, backup DB, monitoring

**Exercices (6 TODO) :**
1. Job `ProcessVideoUpload` avec 3 retries, timeout 120s, queue `processing`
2. Event `OrderPlaced` + Listener `SendOrderConfirmation` (queued)
3. Notification `TaskAssigned` via mail + database + `toArray()` pour front
4. Schedule : `php artisan stats:compute` tous les lundis à 7h + log
5. Dockerfile Laravel multi-stage (PHP 8.3-fpm + Nginx) avec non-root user
6. `php artisan horizon` + config supervision 3 workers sur queue `default`

**Mini-projet — Système de notifications**
- Job `SendEmailDigest` (queue `emails`, delay 5min)
- Event `UserRegistered` → Listeners : email de bienvenue + créer profil
- Notification `NewComment` via mail + database
- Schedule : rapport quotidien `php artisan report:daily`
- Dockerfile + docker-compose (app + nginx + mysql + redis + horizon)
- Dashboard `/horizon` accessible admin seulement

---

## 8. Projet Final — Blog CMS Laravel

**Fichier :** `projet-final/index.html`

### Schéma de la base
```
users       (id, name, email, password, role, avatar, bio, email_verified_at, created_at)
                ↑ FK author_id
posts       (id, title, slug, excerpt, body, author_id, category_id, status, published_at, created_at)
                ↑ FK category_id              ↑ FK post_id    ↑ FK tag_id
categories  (id, name, slug, description, color, created_at)
tags        (id, name, slug, color)   post_tags (post_id, tag_id)
                ↑ FK post_id   ↑ FK author_id
comments    (id, post_id, author_id, body, status, parent_id, created_at)
```

### Livrables
- Modèles Eloquent complets avec relations + factories + seeders
- Interface Blade : accueil, liste articles, détail, profil auteur
- Panel Admin : CRUD articles/catégories/tags, modération commentaires
- API REST `/api/v1` : posts, categories, tags, auth Sanctum
- Authentification complète (register/login/logout/forgot-password)
- Rôles : `reader`, `author`, `editor`, `admin`
- Tests PHPUnit : 25+ tests, coverage ≥ 80%
- Docker + docker-compose + README complet

### Endpoints API
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| POST | `/api/v1/auth/register` | Inscription | Non |
| POST | `/api/v1/auth/login` | Connexion → token Sanctum | Non |
| GET | `/api/v1/auth/me` | Profil courant | ✓ |
| GET | `/api/v1/posts` | Liste paginée + filtres | Non |
| POST | `/api/v1/posts` | Créer un article | author+ |
| GET | `/api/v1/posts/{slug}` | Détail + commentaires | Non |
| PUT | `/api/v1/posts/{slug}` | Mettre à jour | owner/editor |
| DELETE | `/api/v1/posts/{slug}` | Supprimer | owner/admin |
| GET | `/api/v1/categories` | Liste catégories | Non |
| GET | `/api/v1/categories/{slug}/posts` | Articles par catégorie | Non |
| GET | `/api/v1/tags` | Liste tags | Non |
| POST | `/api/v1/posts/{slug}/comments` | Ajouter commentaire | ✓ |
| PATCH | `/api/v1/comments/{id}/approve` | Approuver | editor+ |
| GET | `/api/v1/stats` | KPIs globaux | admin |
| GET | `/health` | Health check | Non |

### Critères de validation
- `GET /api/v1/posts` sans token → 200 (public)
- `POST /api/v1/posts` sans token → 401
- `PUT /api/v1/posts/{slug}` par non-propriétaire → 403
- `POST /api/v1/auth/register` email déjà pris → 422 avec message FR
- Pagination `?page=2&per_page=5` → `{ data, meta: {total,last_page}, links }`
- `php artisan migrate:fresh --seed` → OK sans erreur
- `docker compose up` → app sur `:8000`, `/health` → `{"status":"ok"}`
- `php artisan test --coverage` → coverage ≥ 80%
- Panel admin `/admin` accessible uniquement `role=admin` → sinon 403

---

## 9. Quiz — Structure QUIZ_DATA_LA

```javascript
var QUIZ_DATA_LA = {
  LA01: { id:"LA01", emoji:"🐘", titre:"PHP 8.x Moderne", couleur:"#8892be", questions:[...10 questions] },
  LA02: { id:"LA02", emoji:"🔴", titre:"Laravel Fondamentaux", couleur:"#FF2D20", questions:[...] },
  LA03: { id:"LA03", emoji:"🗒️", titre:"Blade & Vues", couleur:"#f97316", questions:[...] },
  LA04: { id:"LA04", emoji:"🗄️", titre:"Eloquent ORM", couleur:"#14b8a6", questions:[...] },
  LA05: { id:"LA05", emoji:"🔐", titre:"Middleware & Auth", couleur:"#f0c419", questions:[...] },
  LA06: { id:"LA06", emoji:"⚡", titre:"API REST & Sanctum", couleur:"#3fb950", questions:[...] },
  LA07: { id:"LA07", emoji:"🧪", titre:"Tests PHPUnit", couleur:"#79c0ff", questions:[...] },
  LA08: { id:"LA08", emoji:"🐳", titre:"Queues & Déploiement", couleur:"#0db7ed", questions:[...] },
  LAFINAL: { id:"LAFINAL", emoji:"🏆", titre:"QCM Final Laravel", couleur:"#f78166", questions:[...] }
};
```

**Variables quiz :**
```javascript
var MODULES_VALIDES = new Set(['LA01','LA02','LA03','LA04','LA05','LA06','LA07','LA08','LAFINAL']);
var STORAGE_PREFIX  = 'laravel-quiz-result-';
var CONFETTI_COLORS = ['#FF2D20','#ff6b5b','#8892be','#3fb950','#79c0ff','#f78166'];
```

---

## 10. Questions QCM — 90 questions complètes

### LA01 — PHP 8.x Moderne (10 questions)

1. **Q :** Que fait `declare(strict_types=1)` en PHP ?
   - A) Active le mode production
   - **B) Force la vérification stricte des types passés aux fonctions** ✓
   - C) Désactive les warnings
   - D) Active le JIT compiler
   - **Expl :** Sans strict_types, PHP convertit silencieusement `"5"` en `5`. Avec strict_types=1, passer une chaîne à un paramètre `int` lève une TypeError.

2. **Q :** Quelle syntaxe PHP 8 remplace avantageusement switch/case ?
   - A) `select()`
   - **B) `match()`** ✓
   - C) `when()`
   - D) `case()`
   - **Expl :** `match()` est plus strict (comparaison identique ===), retourne une valeur, et lève UnhandledMatchError si aucun bras ne correspond.

3. **Q :** Que sont les "named arguments" PHP 8.0 ?
   - A) Des arguments avec valeurs par défaut
   - **B) Des arguments passés par nom plutôt que par position** ✓
   - C) Des arguments typés obligatoires
   - D) Des arguments constants
   - **Expl :** `htmlspecialchars(string: $s, encoding: 'UTF-8')` — on peut sauter des arguments optionnels et améliorer la lisibilité.

4. **Q :** Quelle est la particularité d'une propriété `readonly` PHP 8.1 ?
   - A) Elle ne peut pas être typée
   - **B) Elle ne peut être assignée qu'une seule fois, dans le constructeur** ✓
   - C) Elle est automatiquement statique
   - D) Elle est public par défaut
   - **Expl :** `readonly` garantit l'immuabilité après initialisation. Toute tentative de réassignation lève Error.

5. **Q :** Que fait le constructor promotion PHP 8.0 ?
   - A) Appelle le constructeur du parent automatiquement
   - **B) Déclare ET initialise une propriété depuis le paramètre du constructeur** ✓
   - C) Crée un constructeur statique
   - D) Rend le constructeur public
   - **Expl :** `public function __construct(public readonly string $name)` évite de déclarer la propriété séparément et de faire `$this->name = $name`.

6. **Q :** Quel opérateur PHP 8.0 remplace `isset($a) ? $a->b : null` ?
   - A) `$a??->b`
   - **B) `$a?->b`** ✓
   - C) `$a->?b`
   - D) `$a->b??`
   - **Expl :** L'opérateur nullsafe `?->` court-circuite la chaîne si la variable est null, sans lever d'erreur.

7. **Q :** Comment déclarer un enum backed string en PHP 8.1 ?
   - A) `enum Status { case Active = 'active'; }`
   - **B) `enum Status: string { case Active = 'active'; }`** ✓
   - C) `enum Status extends string { case Active; }`
   - D) `string enum Status { Active; }`
   - **Expl :** Un "backed enum" associe chaque case à une valeur scalaire. `Status::from('active')` retourne `Status::Active`. `Status::Active->value` retourne `'active'`.

8. **Q :** Quelle commande Composer installe les dépendances de production uniquement ?
   - A) `composer install --production`
   - **B) `composer install --no-dev`** ✓
   - C) `composer update --prod`
   - D) `composer require --only-prod`
   - **Expl :** `--no-dev` exclut le bloc `require-dev` du composer.json. Utilisé dans les images Docker de production.

9. **Q :** Que fait `array_map(fn($x) => $x * 2, $tableau)` ?
   - A) Filtre les éléments du tableau
   - **B) Applique la fonction à chaque élément et retourne un nouveau tableau** ✓
   - C) Trie le tableau
   - D) Réduit le tableau à une valeur
   - **Expl :** `array_map` est l'équivalent PHP de `.map()` en JS. `array_filter` filtre, `array_reduce` réduit.

10. **Q :** Qu'est-ce qu'un Fiber PHP 8.1 ?
    - A) Un type de tableau spécial
    - **B) Une coroutine permettant de suspendre/reprendre l'exécution d'un bloc de code** ✓
    - C) Un mécanisme de compression
    - D) Une extension de classe abstraite
    - **Expl :** Les Fibers sont la base de l'async PHP. ReactPHP et Amp les utilisent pour l'I/O non-bloquant sans `async/await` syntaxique.

---

### LA02 — Laravel Fondamentaux (10 questions)

1. **Q :** Quel fichier contient les variables d'environnement d'une app Laravel ?
   - A) `config/app.php`
   - **B) `.env`** ✓
   - C) `bootstrap/app.php`
   - D) `storage/env.php`
   - **Expl :** Le fichier `.env` n'est jamais committé (`.gitignore`). On copie `.env.example`. Les valeurs sont lues via `env('KEY')` ou `config()`.

2. **Q :** Quelle commande crée un controller resource complet ?
   - A) `php artisan make:controller Article`
   - **B) `php artisan make:controller ArticleController --resource`** ✓
   - C) `php artisan create:controller --all ArticleController`
   - D) `php artisan controller:resource Article`
   - **Expl :** `--resource` génère les 7 méthodes : index, create, store, show, edit, update, destroy. `--api` génère sans create/edit (pour une API pure).

3. **Q :** Quelle route génère automatiquement toutes les routes CRUD pour une API ?
   - A) `Route::resource('articles', ArticleController::class)`
   - **B) `Route::apiResource('articles', ArticleController::class)`** ✓
   - C) `Route::crud('articles', ArticleController::class)`
   - D) `Route::rest('articles', ArticleController::class)`
   - **Expl :** `apiResource` génère 5 routes (sans les routes create/edit qui servent les formulaires HTML). `resource` en génère 7.

4. **Q :** Que fait `php artisan route:list` ?
   - A) Crée un fichier de routes
   - **B) Affiche toutes les routes enregistrées avec méthode, URI, nom, controller** ✓
   - C) Optimise les routes en cache
   - D) Supprime les routes orphelines
   - **Expl :** Très utile pour déboguer. `--path=api` filtre sur un préfixe. `php artisan route:cache` optimise pour la prod.

5. **Q :** Comment accéder à un paramètre de route `{id}` dans un controller ?
   - A) `$_GET['id']`
   - **B) En déclarant le paramètre typé dans la méthode : `public function show(string $id)`** ✓
   - C) `request()->route('id')`
   - D) `$this->params['id']`
   - **Expl :** Laravel injecte automatiquement les paramètres de route dans la méthode du controller. Avec Route Model Binding : `public function show(Article $article)` → objet complet.

6. **Q :** Quelle façade Laravel permet d'envoyer un email ?
   - A) `Notification::mail()`
   - **B) `Mail::to($user)->send(new WelcomeMail())`** ✓
   - C) `Email::send($user, 'welcome')`
   - D) `SMTP::dispatch()`
   - **Expl :** La façade `Mail` utilise la classe Mailable. En développement, Mailpit capture les emails pour les inspecter sans les envoyer.

7. **Q :** Que retourne `response()->json(['data' => $items], 201)` ?
   - A) Une vue Blade encodée en JSON
   - **B) Une réponse HTTP 201 avec body JSON et Content-Type: application/json** ✓
   - C) Un redirect avec flash data JSON
   - D) Un stream de données JSON
   - **Expl :** `response()->json()` encode automatiquement en JSON et ajoute le header `Content-Type: application/json`. Le 2ème paramètre est le code HTTP.

8. **Q :** Dans quel dossier se trouvent les controllers Laravel par convention ?
   - A) `src/Controllers/`
   - **B) `app/Http/Controllers/`** ✓
   - C) `app/Controllers/`
   - D) `routes/Controllers/`
   - **Expl :** La structure `app/Http/` contient Controllers, Middleware, Requests. `app/Models/` pour les modèles. `app/Services/` est une convention non imposée.

9. **Q :** Quelle méthode valide les données d'une requête et lève une exception si invalide ?
   - A) `$request->check()`
   - **B) `$request->validate(['field' => 'required|string|max:255'])`** ✓
   - C) `Validator::assert($request)`
   - D) `$request->rules()`
   - **Expl :** `validate()` retourne les données validées (tableau). Si la validation échoue, Laravel retourne automatiquement une réponse 422 avec les erreurs (API) ou redirige (web).

10. **Q :** Que fait `php artisan tinker` ?
    - A) Optimise l'application pour la production
    - **B) Ouvre un REPL interactif avec accès à toute l'application Laravel** ✓
    - C) Analyse les vulnérabilités de sécurité
    - D) Génère la documentation automatique
    - **Expl :** Tinker utilise PsySH. On peut tester du code Eloquent, créer des instances, appeler des services — directement dans le contexte de l'app.

---

### LA03 — Blade & Vues (10 questions)

1. **Q :** Quelle syntaxe Blade échappe les caractères HTML ?
   - A) `{! $variable !}`
   - **B) `{{ $variable }}`** ✓
   - C) `{# $variable #}`
   - D) `<% $variable %>`
   - **Expl :** `{{ }}` échappe (`htmlspecialchars`). `{!! !!}` n'échappe pas (dangereux avec contenu utilisateur). Toujours utiliser `{{ }}` par défaut.

2. **Q :** Comment inclure une section d'un layout parent dans Blade ?
   - A) `@include('parent')`
   - **B) `@extends('layouts.app')` + `@section('content')`** ✓
   - C) `@layout('app')` + `@block('content')`
   - D) `@use('layouts/app')` + `@fill('content')`
   - **Expl :** `@extends` déclare le layout parent. `@section('nom')...@endsection` remplace le `@yield('nom')` correspondant dans le layout.

3. **Q :** Comment créer un composant Blade anonyme `<x-alert>` ?
   - A) `php artisan make:view alert`
   - **B) Créer `resources/views/components/alert.blade.php`** ✓
   - C) `php artisan make:component alert --anonymous`
   - D) `php artisan blade:component alert`
   - **Expl :** Un composant anonyme est un simple fichier Blade dans `components/`. Un composant de classe (`make:component`) a aussi une classe PHP dans `app/View/Components/`.

4. **Q :** Quelle directive affiche du contenu uniquement pour les utilisateurs connectés ?
   - A) `@connected`
   - **B) `@auth ... @endauth`** ✓
   - C) `@loggedin ... @endloggedin`
   - D) `@user ... @enduser`
   - **Expl :** `@auth` = utilisateur connecté. `@guest` = visiteur non connecté. On peut préciser le guard : `@auth('admin')`.

5. **Q :** Comment passer des données à un composant Blade ?
   - A) `<x-card data="$title">`
   - **B) `<x-card :title="$title">` avec `@props(['title'])` dans le composant** ✓
   - C) `<x-card title="{{ $title }}">`
   - D) `<x-card pass:title="$title">`
   - **Expl :** Le préfixe `:` évalue l'expression PHP. Sans `:`, c'est une chaîne littérale. `@props` déclare les variables attendues.

6. **Q :** Quelle directive Blade protège contre les failles CSRF dans un formulaire ?
   - A) `@secure`
   - **B) `@csrf`** ✓
   - C) `@token`
   - D) `@protect`
   - **Expl :** `@csrf` génère un input hidden `_token` que Laravel vérifie sur chaque requête POST/PUT/DELETE. Sans lui, la requête est rejetée avec 419.

7. **Q :** Comment implémenter une méthode HTTP PUT dans un formulaire HTML ?
   - A) `<form method="PUT">`
   - **B) `<form method="POST">` + `@method('PUT')`** ✓
   - C) `<form method="POST" action-method="PUT">`
   - D) `<input type="hidden" method="PUT">`
   - **Expl :** HTML ne supporte que GET et POST. Laravel lit le champ `_method` pour simuler PUT/PATCH/DELETE.

8. **Q :** Que fait `{{ $loop->iteration }}` dans une boucle `@foreach` ?
   - A) Retourne l'index (commence à 0)
   - **B) Retourne le numéro d'itération (commence à 1)** ✓
   - C) Retourne la longueur du tableau
   - D) Retourne l'objet courant
   - **Expl :** `$loop` est injecté par Blade. Propriétés : `index` (0-based), `iteration` (1-based), `first`, `last`, `even`, `odd`, `count`, `depth`.

9. **Q :** Comment afficher un message d'erreur de validation Blade ?
   - A) `{{ $errors->first('field') }}` mais `@error` est plus élégant
   - **B) `@error('field') {{ $message }} @enderror`** ✓
   - C) `@if(error('field')) ... @endif`
   - D) `{{ validation_error('field') }}`
   - **Expl :** `@error` vérifie si le champ a une erreur et expose `$message`. Aussi : `$errors->has('field')` et `$errors->get('field')`.

10. **Q :** Quel est le rôle de `@stack('scripts')` dans Blade ?
    - A) Importe jQuery automatiquement
    - **B) Définit un point d'injection où les `@push` des vues enfants seront insérés** ✓
    - C) Concatène tous les scripts en un seul fichier
    - D) Retarde le chargement des scripts
    - **Expl :** `@stack` dans le layout + `@push('scripts')` dans une vue enfant permet à chaque page d'injecter ses scripts spécifiques sans modifier le layout.

---

### LA04 — Eloquent ORM (10 questions)

1. **Q :** Comment définir qu'un champ Eloquent est castable en tableau PHP ?
   - A) `protected $arrays = ['options']`
   - **B) `protected $casts = ['options' => 'array']`** ✓
   - C) `protected $json = ['options']`
   - D) `public function options(): Attribute { return Attribute::get(fn($v) => json_decode($v)); }`
   - **Expl :** `$casts` convertit automatiquement JSON↔array. Laravel 10+ supporte aussi `AsCollection`, `AsEnumArrayObject`, etc.

2. **Q :** Quelle relation Eloquent représente "un Post appartient à un User" ?
   - A) `return $this->hasOne(User::class)`
   - **B) `return $this->belongsTo(User::class)`** ✓
   - C) `return $this->hasMany(User::class)`
   - D) `return $this->morphTo(User::class)`
   - **Expl :** `belongsTo` est du côté qui possède la clé étrangère. `hasOne/hasMany` est du côté parent. La FK `user_id` est dans la table `posts`.

3. **Q :** Que fait `Post::with('author', 'tags')->paginate(15)` ?
   - A) Filtre les posts par auteur et tags
   - **B) Charge les relations author et tags en eager loading, évitant le problème N+1** ✓
   - C) Joint les tables SQL avec JOIN
   - D) Précharge les posts en cache
   - **Expl :** Sans `with()`, accéder à `$post->author` dans une boucle génère 1 requête par post (N+1). Avec `with()`, Eloquent fait 1 requête supplémentaire par relation.

4. **Q :** Quelle méthode Eloquent crée OU retourne un enregistrement existant selon les critères ?
   - A) `Post::create($data)`
   - **B) `Post::firstOrCreate(['slug' => $slug], $data)`** ✓
   - C) `Post::findOrFail($slug)`
   - D) `Post::updateOrInsert(['slug' => $slug])`
   - **Expl :** `firstOrCreate` : cherche d'abord, crée si inexistant. `updateOrCreate` : met à jour si trouvé, crée sinon. `upsert` pour des opérations en masse.

5. **Q :** Quelle commande génère une migration ET un modèle en même temps ?
   - A) `php artisan make:migration --with-model Post`
   - **B) `php artisan make:model Post -m`** ✓
   - C) `php artisan make:model Post --migration`
   - D) Les deux commandes sont séparées obligatoirement
   - **Expl :** `php artisan make:model Post -m` (ou `--migration`) crée le modèle ET la migration. Flags utiles : `-f` (factory), `-s` (seeder), `-c` (controller), `-a` (all).

6. **Q :** Comment accéder à une colonne de la table pivot dans une relation N:N ?
   - A) `$tag->pivot` directement sans configuration
   - **B) `->withPivot('created_at')` dans la relation + `$post->tags()->first()->pivot->created_at`** ✓
   - C) `$post->tags->pivot`
   - D) `Pivot::find($postId, $tagId)`
   - **Expl :** Par défaut le pivot n'expose que les FK. `withPivot('col')` l'expose. `withTimestamps()` ajoute created_at/updated_at sur la pivot.

7. **Q :** Que fait `Post::factory()->count(50)->create()` ?
   - A) Génère 50 posts en mémoire sans les sauvegarder
   - **B) Génère et sauvegarde 50 posts en base avec des données fake** ✓
   - C) Crée un post et 50 commentaires associés
   - D) Simule 50 requêtes GET sur /posts
   - **Expl :** `->make()` génère sans sauvegarder. `->create()` sauvegarde. `->raw()` retourne un tableau PHP. `->createMany([...])` crée avec des données personnalisées.

8. **Q :** Qu'est-ce qu'un scope Eloquent `scopePublished($query)` ?
   - A) Un middleware qui filtre les requêtes HTTP
   - **B) Une méthode qui encapsule une contrainte de requête réutilisable** ✓
   - C) Un observer qui s'exécute avant la création
   - D) Un cast personnalisé
   - **Expl :** `Post::published()->latest()->paginate()` — le scope `scopePublished` ajoute `->where('status', 'published')`. Les scopes globaux s'appliquent automatiquement.

9. **Q :** Quel trait Eloquent active la suppression douce (soft delete) ?
   - A) `use SoftDestroy`
   - **B) `use SoftDeletes`** ✓
   - C) `use SafeDelete`
   - D) `use TrashableModel`
   - **Expl :** `SoftDeletes` remplit `deleted_at` au lieu de supprimer. `Post::withTrashed()` inclut les soft deleted. `Post::onlyTrashed()` les liste. `->restore()` les récupère.

10. **Q :** Comment forcer un ordre par défaut sur tous les résultats d'un model ?
    - A) Ajouter `->orderBy()` à chaque query
    - **B) Utiliser un Global Scope avec `->orderBy()` dans `apply()`** ✓
    - C) Surcharger `all()` dans le model
    - D) Définir `$defaultOrder` dans le model
    - **Expl :** Un Global Scope implémente `Scope::apply()`. Il s'applique automatiquement à toutes les requêtes sauf si désactivé avec `->withoutGlobalScope(MonScope::class)`.

---

### LA05 — Middleware & Auth (10 questions)

1. **Q :** Où s'enregistre un middleware dans Laravel 11 ?
   - A) `app/Http/Kernel.php`
   - **B) `bootstrap/app.php` via `->withMiddleware()`** ✓
   - C) `config/middleware.php`
   - D) `routes/middleware.php`
   - **Expl :** Laravel 11 a supprimé `Kernel.php`. L'enregistrement se fait dans `bootstrap/app.php`. Les alias, groupes et middleware globaux y sont configurés.

2. **Q :** Que retourne un middleware pour laisser passer la requête ?
   - A) `return true`
   - **B) `return $next($request)`** ✓
   - C) `return $request->continue()`
   - D) `return response()->pass()`
   - **Expl :** `$next($request)` passe la requête au middleware suivant (ou au controller si c'est le dernier). On peut aussi modifier la réponse `$response = $next($request); $response->header(...); return $response;`

3. **Q :** Quelle méthode vérifie une Gate dans un controller Laravel ?
   - A) `Gate::check('update-post', $post)`
   - **B) `$this->authorize('update', $post)`** ✓
   - C) `Auth::can('update-post')`
   - D) `$request->user()->allowed('update', $post)`
   - **Expl :** `$this->authorize()` lève une `AuthorizationException` (403) si refusé. `Gate::allows()` retourne bool sans exception. `@can` est la version Blade.

4. **Q :** Où définit-on les politiques (Policies) d'autorisation ?
   - A) `config/policies.php`
   - **B) Dans `app/Policies/` + auto-discovery basé sur le nom du modèle** ✓
   - C) Dans le modèle concerné
   - D) Dans `routes/policies.php`
   - **Expl :** Laravel découvre automatiquement `PostPolicy` pour le modèle `Post`. On peut aussi enregistrer manuellement dans `AppServiceProvider::boot()`.

5. **Q :** Que fait `auth()->user()` si personne n'est connecté ?
   - A) Lève une exception
   - **B) Retourne `null`** ✓
   - C) Retourne un utilisateur guest
   - D) Redirige vers /login
   - **Expl :** `auth()->user()` retourne l'utilisateur courant ou `null`. Pour forcer l'authentification, utiliser le middleware `auth` qui redirige vers /login.

6. **Q :** Comment créer un token Sanctum avec des abilities (scopes) spécifiques ?
   - A) `$user->createToken('mobile', scopes: ['read-tasks'])`
   - **B) `$user->createToken('mobile', ['read-tasks', 'create-tasks'])`** ✓
   - C) `Sanctum::token($user)->abilities(['read-tasks'])`
   - D) `$user->token()->withAbilities(['read-tasks'])`
   - **Expl :** Le 2ème paramètre de `createToken()` est le tableau d'abilities. Dans les routes : `$request->user()->tokenCan('read-tasks')` vérifie l'ability.

7. **Q :** Quelle middleware Laravel gère le throttling (rate limiting) des requêtes ?
   - A) `RateLimit`
   - **B) `throttle:60,1`** ✓
   - C) `limit:60`
   - D) `ratelimit:60,1`
   - **Expl :** `throttle:60,1` autorise 60 requêtes par minute. Retourne 429 si dépassé. On peut définir des rate limiters nommés avec `RateLimiter::for('api', fn($req) => ...)`.

8. **Q :** Comment récupérer les données flash après une redirection en Blade ?
   - A) `{{ $flash->success }}`
   - **B) `@if(session('success')) {{ session('success') }} @endif`** ✓
   - C) `{{ flash()->get('success') }}`
   - D) `@flash('success')`
   - **Expl :** `->with('success', 'Message')` dans le controller stocke en session flash. `session('success')` le récupère une seule fois.

9. **Q :** Que fait la méthode `before()` dans une Policy Laravel ?
   - A) S'exécute avant la requête HTTP
   - **B) Court-circuite toutes les autres vérifications (ex: accès total pour les admins)** ✓
   - C) Initialise les données du modèle
   - D) Valide les données avant autorisation
   - **Expl :** `before(User $user, string $ability)` retourne `true` pour bypasser les autres méthodes. Utile pour donner tous les droits aux admins.

10. **Q :** Que génère `php artisan breeze:install blade` ?
    - A) Seulement les routes d'authentification
    - **B) Un système d'auth complet (login, register, reset password) avec vues Blade et Tailwind** ✓
    - C) Un fichier de config auth.php
    - D) Des middlewares d'authentification uniquement
    - **Expl :** Breeze installe les controllers, vues Blade, routes et migrations pour une auth complète. Alternative : Jetstream (plus complet), Fortify (headless).

---

### LA06 — API REST & Sanctum (10 questions)

1. **Q :** Que fait `php artisan make:resource TaskResource` ?
   - A) Crée un controller pour les tâches
   - **B) Crée une classe qui transforme un modèle en tableau JSON structuré** ✓
   - C) Génère les routes API automatiquement
   - D) Crée une migration pour la table tasks
   - **Expl :** `TaskResource extends JsonResource`. La méthode `toArray()` définit la structure JSON. `->whenLoaded('project')` inclut la relation seulement si chargée.

2. **Q :** Quel code HTTP doit retourner `POST /api/tasks` en cas de succès ?
   - A) 200 OK
   - **B) 201 Created** ✓
   - C) 204 No Content
   - D) 202 Accepted
   - **Expl :** 201 signale la création d'une ressource. Retourner la ressource créée dans le body est une bonne pratique. `response()->json($resource, 201)`.

3. **Q :** Comment valider une requête API avec un code HTTP approprié automatiquement ?
   - A) Utiliser `$request->check()`
   - **B) Créer une FormRequest avec `rules()` — Laravel retourne 422 JSON automatiquement** ✓
   - C) Valider manuellement et retourner `response()->json(['error'...])`
   - D) Utiliser `Validator::make()` avec try/catch
   - **Expl :** Laravel détecte que la requête attend du JSON (`Accept: application/json`) et retourne automatiquement les erreurs en JSON au lieu de rediriger.

4. **Q :** Quelle méthode API Resource inclut une relation uniquement si elle est chargée ?
   - A) `$this->relation('project')`
   - **B) `$this->whenLoaded('project')`** ✓
   - C) `$this->include('project')`
   - D) `$this->ifLoaded('project', ProjectResource::class)`
   - **Expl :** `whenLoaded` évite de déclencher une requête supplémentaire si la relation n'a pas été eager-loadée. Retourne `MissingValue` (exclu du JSON) si non chargée.

5. **Q :** Comment paginer une API et inclure les métadonnées `total`, `last_page` ?
   - A) `Task::all()->paginate(15)`
   - **B) `TaskResource::collection(Task::paginate(15))` avec `ResourceCollection`** ✓
   - C) `response()->json(['data' => Task::all(), 'total' => Task::count()])`
   - D) `Task::cursor(15)`
   - **Expl :** `JsonResource::collection()` sur un résultat `paginate()` génère automatiquement `data`, `links` et `meta` (total, last_page, etc.).

6. **Q :** Quel middleware protège les routes API avec Sanctum ?
   - A) `auth:jwt`
   - **B) `auth:sanctum`** ✓
   - C) `api:auth`
   - D) `token:sanctum`
   - **Expl :** `Route::middleware('auth:sanctum')->group(fn() => ...)` protège les routes. Le token doit être envoyé en header `Authorization: Bearer <token>`.

7. **Q :** Comment retourner une erreur 404 en JSON dans un controller API ?
   - A) `return response(404)`
   - **B) `abort(404)` ou `throw new ModelNotFoundException` — géré automatiquement en JSON** ✓
   - C) `return response()->error(404)`
   - D) `throw new HttpException(404)`
   - **Expl :** Laravel détecte `Accept: application/json` et retourne les erreurs en JSON. `findOrFail()` lève automatiquement `ModelNotFoundException` → 404 JSON.

8. **Q :** Quelle est la différence entre `paginate()` et `cursorPaginate()` ?
   - A) `cursorPaginate` est plus lent
   - **B) `paginate` utilise OFFSET SQL (lent sur grandes tables), `cursorPaginate` utilise un curseur (rapide)** ✓
   - C) `cursorPaginate` ne retourne pas le total
   - D) Aucune différence
   - **Expl :** `cursorPaginate` encode la position dans le curseur (souvent `id` ou `created_at`). Plus performant sur 1M+ lignes mais ne permet pas d'aller à une page arbitraire.

9. **Q :** Comment versionner une API Laravel en `/api/v1` ?
   - A) Créer un dossier `routes/v1.php`
   - **B) `Route::prefix('v1')->group(base_path('routes/api_v1.php'))` dans `bootstrap/app.php`** ✓
   - C) Ajouter `version: v1` dans `config/api.php`
   - D) Préfixer chaque route manuellement
   - **Expl :** On crée `routes/api_v1.php` avec les routes v1 et on le monte sous `/api/v1`. Les nouvelles versions ajoutent `routes/api_v2.php` sans casser v1.

10. **Q :** Que retourne `$user->tokens()->delete()` dans Sanctum ?
    - A) Supprime uniquement le token courant
    - **B) Révoque tous les tokens API de l'utilisateur (logout global)** ✓
    - C) Désactive le compte utilisateur
    - D) Retourne la liste des tokens supprimés
    - **Expl :** `$user->currentAccessToken()->delete()` révoque le token courant seulement. `$user->tokens()->delete()` révoque tous les tokens (déconnexion de tous les appareils).

---

### LA07 — Tests PHPUnit (10 questions)

1. **Q :** Que fait le trait `RefreshDatabase` dans un test Laravel ?
   - A) Recharge les factories
   - **B) Réinitialise la base de données à chaque test (migrations + rollback)** ✓
   - C) Vide le cache de la DB
   - D) Crée une DB en mémoire
   - **Expl :** `RefreshDatabase` exécute toutes les migrations avant le test et fait un rollback après. `DatabaseTransactions` utilise des transactions plutôt que des migrations (plus rapide).

2. **Q :** Comment tester qu'une route API retourne le bon statut HTTP ?
   - A) `$this->assertEquals(200, $response->status())`
   - **B) `$this->get('/api/tasks')->assertStatus(200)`** ✓
   - C) `$response->status === 200`
   - D) `$this->assertTrue($response->isOk())`
   - **Expl :** Laravel fournit des assertions fluides : `assertOk()` (200), `assertCreated()` (201), `assertNoContent()` (204), `assertUnauthorized()` (401), `assertForbidden()` (403).

3. **Q :** Comment simuler un utilisateur authentifié dans un test ?
   - A) `Auth::login($user)` avant le test
   - **B) `$this->actingAs($user)->get('/api/me')`** ✓
   - C) `$this->withAuth($user)->get('/api/me')`
   - D) `$this->login($user)` + `$this->get('/api/me')`
   - **Expl :** `actingAs($user)` peut prendre un 2ème paramètre guard : `actingAs($user, 'sanctum')` pour l'auth Sanctum.

4. **Q :** Que vérifie `$this->assertDatabaseHas('tasks', ['title' => 'Fix bug'])` ?
   - A) Que la table tasks a été créée
   - **B) Qu'il existe au moins un enregistrement avec ce title dans la table tasks** ✓
   - C) Que tous les enregistrements ont ce title
   - D) Que la migration a bien ajouté la colonne title
   - **Expl :** `assertDatabaseHas` fait un `SELECT WHERE` et vérifie qu'au moins une ligne correspond. `assertDatabaseMissing` vérifie l'absence. `assertDatabaseCount` vérifie le nombre.

5. **Q :** Comment tester qu'un mail a été envoyé sans le envoyer réellement ?
   - A) `Mail::enable(false)` + vérifier les logs
   - **B) `Mail::fake()` avant le test + `Mail::assertSent(WelcomeMail::class)`** ✓
   - C) `config(['mail.driver' => 'test'])`
   - D) `$this->withoutMail()->get(...)`
   - **Expl :** `Mail::fake()` intercepte tous les mails. `Mail::assertSent(Class::class, fn($mail) => $mail->hasTo($user->email))` vérifie le destinataire.

6. **Q :** Que fait `$this->assertJsonPath('data.0.title', 'Premier article')` ?
   - A) Vérifie que le JSON contient un champ title
   - **B) Vérifie la valeur au chemin dot-notation dans le JSON de la réponse** ✓
   - C) Parse le JSON et compare l'objet entier
   - D) Vérifie que le champ title est requis
   - **Expl :** `assertJsonPath` utilise la notation pointée pour naviguer dans le JSON. `data.0.title` = premier élément du tableau `data`, champ `title`.

7. **Q :** Comment créer un utilisateur admin dans un test ?
   - A) `User::where('role', 'admin')->first()`
   - **B) `User::factory()->state(['role' => 'admin'])->create()`** ✓
   - C) `User::factory()->admin()->create()`
   - D) `AdminUser::factory()->create()`
   - **Expl :** `.state()` surcharge des attributs spécifiques. Alternativement, définir `->admin()` dans la factory : `public function admin(): static { return $this->state(['role' => 'admin']); }`

8. **Q :** Que fait `Queue::fake()` dans un test ?
   - A) Simule une queue lente
   - **B) Empêche les jobs d'être envoyés réellement + permet d'asserter qu'ils ont été dispatchés** ✓
   - C) Exécute les jobs de manière synchrone
   - D) Vide la queue
   - **Expl :** `Queue::fake()` puis `Queue::assertPushed(ProcessUpload::class)`. Pour exécuter les jobs en test : `config(['queue.default' => 'sync'])`.

9. **Q :** Quelle assertion vérifie qu'une réponse JSON contient les clés attendues ?
   - A) `$response->assertJsonKeys(['id', 'title'])`
   - **B) `$response->assertJsonStructure(['id', 'title', 'author' => ['id', 'name']])`** ✓
   - C) `$response->assertJsonHasKeys(['id', 'title'])`
   - D) `$response->assertSchema(['id', 'title'])`
   - **Expl :** `assertJsonStructure` vérifie la présence des clés (pas les valeurs). Pour vérifier valeurs : `assertJson(['title' => 'Mon titre'])` ou `assertJsonPath`.

10. **Q :** Comment mesurer la couverture de code des tests Laravel ?
    - A) `php artisan test:coverage`
    - **B) `php artisan test --coverage` (requiert Xdebug ou PCOV)** ✓
    - C) `phpunit --coverage-text`
    - D) `composer test-coverage`
    - **Expl :** `--coverage` génère le rapport dans le terminal. `--coverage-html=coverage/` génère un rapport HTML. `--min=80` fait échouer si la couverture est < 80%.

---

### LA08 — Queues & Déploiement (10 questions)

1. **Q :** Comment dispatcher un job en background Laravel ?
   - A) `new ProcessEmail($user)->run()`
   - **B) `ProcessEmail::dispatch($user)` ou `dispatch(new ProcessEmail($user))`** ✓
   - C) `Queue::push(new ProcessEmail($user))`
   - D) `ProcessEmail::handle($user)`
   - **Expl :** `dispatch()` envoie le job dans la queue. `ProcessEmail::dispatchSync($user)` l'exécute synchronement. `->delay(now()->addMinutes(10))` le reporte.

2. **Q :** Quelle commande démarre le worker de queue Laravel ?
   - A) `php artisan queue:start`
   - **B) `php artisan queue:work`** ✓
   - C) `php artisan jobs:run`
   - D) `php artisan queue:process`
   - **Expl :** `queue:work` traite les jobs en continu. `queue:listen` recharge après chaque job (plus lent). En prod, Supervisor maintient le processus actif. Horizon remplace les deux.

3. **Q :** Que fait `php artisan schedule:run` ?
   - A) Lance tous les jobs immédiatement
   - **B) Exécute les tâches planifiées dont l'heure est due** ✓
   - C) Configure le cron système
   - D) Redémarre le scheduler
   - **Expl :** Le cron système appelle `php artisan schedule:run` toutes les minutes. Laravel vérifie quelles tâches doivent s'exécuter. `schedule:work` pour dev sans cron.

4. **Q :** Comment envoyer une notification à un utilisateur via mail ET base de données ?
   - A) `$user->sendMail(new Notif())` + `$user->saveNotif(new Notif())`
   - **B) `$user->notify(new TaskAssigned($task))` avec `via() { return ['mail','database']; }`** ✓
   - C) `Notification::send($user, 'mail', new TaskAssigned())`
   - D) `Mail::to($user)->queue(new TaskAssigned())` + `$user->notifications()->create()`
   - **Expl :** `via()` déclare les canaux. `toMail()` construit le MailMessage. `toDatabase()` retourne un tableau stocké dans la table `notifications`.

5. **Q :** Quelle est la bonne pratique pour les secrets dans un Dockerfile Laravel ?
   - A) Les mettre en ARG dans le Dockerfile
   - **B) Ne jamais les mettre dans l'image — injecter via variables d'env au runtime** ✓
   - C) Les chiffrer avec `php artisan key:generate`
   - D) Les stocker dans `config/secrets.php` (gitignorés)
   - **Expl :** Un `ARG` ou `ENV` dans le Dockerfile est visible dans les layers de l'image. Injecter via `docker run -e APP_KEY=...` ou Kubernetes Secrets.

6. **Q :** Que fait `php artisan optimize` en production ?
   - A) Optimise les images du projet
   - **B) Met en cache les routes, config, vues et events pour de meilleures performances** ✓
   - C) Minifie le CSS et JS
   - D) Supprime les fichiers de log
   - **Expl :** `optimize` exécute `route:cache`, `config:cache`, `view:cache`, `event:cache`. Doit être lancé après chaque déploiement. `optimize:clear` pour effacer les caches.

7. **Q :** Que fait `$job->tries = 3` dans un Job Laravel ?
   - A) Exécute le job 3 fois en parallèle
   - **B) Réessaie le job jusqu'à 3 fois si une exception est levée** ✓
   - C) Timeout du job en 3 secondes
   - D) Exécute le job dans 3 minutes
   - **Expl :** Après `$tries` échecs, le job est envoyé dans la dead letter queue. `$backoff = [1, 5, 10]` configure les délais entre tentatives en secondes.

8. **Q :** Quel service Laravel gère et supervise les queues avec un dashboard ?
   - A) Laravel Telescope
   - **B) Laravel Horizon** ✓
   - C) Laravel Scout
   - D) Laravel Echo
   - **Expl :** Horizon surveille les workers Redis, affiche les métriques, les jobs failed/completed, et permet de balancer la charge entre queues. Nécessite Redis.

9. **Q :** Quelle instruction Dockerfile copie SEULEMENT les dépendances de production ?
   - A) `COPY vendor/ vendor/`
   - **B) `RUN composer install --no-dev --optimize-autoloader`** ✓
   - C) `RUN composer require --production`
   - D) `COPY --production vendor/ vendor/`
   - **Expl :** `--no-dev` exclut `require-dev`. `--optimize-autoloader` génère un classmap optimisé. Dans un multi-stage, on copie le dossier `vendor/` du builder vers le runner.

10. **Q :** Que configure `->withoutOverlapping()` sur une tâche schedulée ?
    - A) Exécute la tâche une seule fois
    - **B) Empêche une nouvelle instance de démarrer si la précédente tourne encore** ✓
    - C) Désactive la tâche en production
    - D) Exécute la tâche en background
    - **Expl :** `withoutOverlapping()` utilise un verrou atomique (cache). Si le job précédent n'a pas terminé, le suivant est ignoré. `->runInBackground()` l'exécute sans bloquer le scheduler.

---

### LAFINAL — QCM Final Laravel (10 questions)

1. **Q :** Quelle est l'architecture complète d'une requête Laravel (ordre correct) ?
   - A) Route → Controller → Middleware → Response
   - **B) public/index.php → Kernel → Middleware → Router → Controller → Response** ✓
   - C) Router → Middleware → Kernel → Controller
   - D) index.php → Controller → Middleware → Route
   - **Expl :** Toute requête entre par `public/index.php` qui bootstrap l'app, passe par le Kernel (middleware globaux), est routée, passe les middleware de route, puis atteint le controller.

2. **Q :** Pourquoi utiliser `FormRequest` plutôt que `$request->validate()` directement ?
   - A) FormRequest est plus rapide
   - **B) Séparation des responsabilités : validation extraite du controller, réutilisable, testable** ✓
   - C) FormRequest supporte plus de règles
   - D) FormRequest fonctionne aussi avec les tests
   - **Expl :** `StorePostRequest::authorize()` + `::rules()` = SRP respecté. Le controller ne contient que la logique métier. La FormRequest peut être testée unitairement.

3. **Q :** Quel design pattern Eloquent met en oeuvre `Post::published()->latest()->get()` ?
   - A) Repository pattern
   - **B) Query Scope pattern (Builder pattern fluent)** ✓
   - C) Observer pattern
   - D) Decorator pattern
   - **Expl :** Les scopes Eloquent utilisent le builder pattern : chaque méthode modifie et retourne le query builder. La chaîne se lit comme une phrase anglaise.

4. **Q :** Comment éviter le problème N+1 dans une API qui retourne des posts avec leurs auteurs ?
   - A) Utiliser `Post::all()` + boucle PHP pour les auteurs
   - **B) `Post::with('author')->paginate(15)` — eager loading en une requête** ✓
   - C) Stocker le nom de l'auteur directement dans la table posts
   - D) Utiliser `select_related()` (Django)
   - **Expl :** Sans `with()` : 1 requête pour les posts + N requêtes pour les auteurs. Avec `with()` : 2 requêtes au total (1 posts + 1 auteurs avec WHERE IN). Toujours profiler avec Telescope/Debugbar.

5. **Q :** Que fait `Policy::before()` pour un utilisateur admin ?
   - A) Empêche l'admin d'accéder à certaines ressources
   - **B) Retourner `true` bypasse toutes les autres vérifications de la Policy pour l'admin** ✓
   - C) Initialise les données avant l'autorisation
   - D) Journalise les accès admin
   - **Expl :** `public function before(User $user): ?bool { if ($user->isAdmin()) return true; return null; }` — retourner `null` continue vers les méthodes spécifiques.

6. **Q :** Comment structurer une réponse d'erreur API Laravel cohérente ?
   - A) Laisser Laravel retourner ses erreurs par défaut
   - **B) Personnaliser `renderable()` dans `bootstrap/app.php` pour retourner JSON structuré** ✓
   - C) Utiliser try/catch dans chaque controller
   - D) Créer un middleware qui intercepte les exceptions
   - **Expl :** `->withExceptions(function ($exceptions) { $exceptions->render(fn(Exception $e, $req) => response()->json([...])); })` centralise la gestion d'erreurs.

7. **Q :** Quelle différence entre `Mail::fake()` et `config(['mail.mailer' => 'log'])` dans les tests ?
   - A) Aucune différence
   - **B) `Mail::fake()` permet d'asserter l'envoi dans le test, `log` envoie vers les logs sans assertion** ✓
   - C) `log` est plus rapide
   - D) `Mail::fake()` envoie réellement les mails
   - **Expl :** `Mail::fake()` stocke les mails en mémoire et expose `Mail::assertSent/assertNotSent`. `log` écrit dans `storage/logs/` mais ne permet pas d'assertions PHPUnit.

8. **Q :** Comment déployer zero-downtime une app Laravel sur un serveur ?
   - A) Arrêter le serveur, uploader, redémarrer
   - **B) Symlink + Laravel Envoyer / Deployer : nouvelle release active = changer le symlink** ✓
   - C) `php artisan update --live`
   - D) Remplacer les fichiers directement en FTP
   - **Expl :** Le pattern : chaque déploiement crée un nouveau dossier `releases/YYYYMMDD/`, `php artisan optimize`, puis `current/` pointe vers la nouvelle release via symlink atomique.

9. **Q :** Quelle est la responsabilité de `TaskResource` vs `TaskCollection` ?
   - A) Aucune différence
   - **B) Resource transforme un objet unique, Collection transforme une liste (avec pagination)** ✓
   - C) Collection inclut plus de champs
   - D) Resource est pour l'API v1, Collection pour v2
   - **Expl :** `TaskResource::collection($tasks)` utilise `TaskResource` pour chaque item. `TaskCollection` permet de personnaliser les métadonnées de la collection (wrapper, meta custom).

10. **Q :** Pourquoi mettre `APP_DEBUG=false` en production Laravel ?
    - A) Améliore les performances de 50%
    - **B) Empêche l'affichage des stack traces (chemins, variables, code) aux utilisateurs** ✓
    - C) Désactive les logs d'erreur
    - D) Réduit la consommation mémoire
    - **Expl :** En debug mode, Laravel affiche une page d'erreur détaillée avec le code source, les variables, la config. En production, cela exposerait des informations sensibles. Les erreurs vont dans `storage/logs/`.

---

## 11. Ordre de génération (13 étapes)

```
1.  formation-laravel/shared.css
2.  formation-laravel/shared.js
3.  formation-laravel/index.html
4.  formation-laravel/quiz/data.js
5.  formation-laravel/quiz/index.html
6.  formation-laravel/quiz/quiz.html
7.  Modules 01–08 : cours.html + exercices.php + solutions.php + mini-projet/index.html + solution
    (générer par module, en commençant par 01)
8.  formation-laravel/projet-final/index.html
9.  formation-laravel/projet-final/solution/ (app complet Laravel)
10. Mettre à jour index.html principal :
    - Trouver la carte Laravel (status: 'soon')
    - Changer en : path: 'formation-laravel/index.html', status: 'available'
```

---

## 12. Mise à jour index.html principal

Trouver la ligne contenant `'Laravel'` dans la section `formations` de `index.html` (racine du projet) et changer :
```js
// Avant
path: null, status: 'soon'

// Après
path: 'formation-laravel/index.html', status: 'available'
```

---

## 13. Notes importantes

- **Syntaxe PHP** : toujours `declare(strict_types=1)` en tête des fichiers PHP
- **PSR-12** : indentation 4 espaces, noms de classes PascalCase, méthodes camelCase
- **Highlight.js** : utiliser `language-php`, `language-bash`, `language-json`, `language-yaml`
- **var** dans quiz JS (pas `let/const`) pour compatibilité maximale
- **htmlEscape** : définir en tête de quiz.html (ne pas compter sur shared.js)
- **STORAGE_PREFIX** : `'laravel-quiz-result-'` (distinct des autres formations)
- **LocalStorage key** : `'formation-laravel-progress'`
- **Module valides** : `['LA01','LA02','LA03','LA04','LA05','LA06','LA07','LA08','LAFINAL']`
- **Emojis modules** : 🐘 LA01, 🔴 LA02, 🗒️ LA03, 🗄️ LA04, 🔐 LA05, ⚡ LA06, 🧪 LA07, 🐳 LA08, 🏆 LAFINAL
- **shared.js** : copier le même pattern que formation-python/shared.js avec `window.htmlEscape` en premier
- **Introduction** : Module 01 doit avoir une intro "Pourquoi Laravel ?" similaire à la page Python Module 01
- **Docker** : Dockerfile Laravel = `php:8.3-fpm` + Nginx séparé + `composer install --no-dev`
- **Projet final** : BlogCMS — pas de mini-projet supplémentaire, le projet final EST la démonstration complète
```
