/* Formation Laravel Backend — Données QCM */
var QUIZ_DATA_LA = {

  LA01: {
    id: 'LA01', emoji: '🐘', titre: 'PHP 8.x Moderne', couleur: '#8892be',
    questions: [
      {
        q: "Que fait `declare(strict_types=1)` en PHP ?",
        choices: ["Force la vérification stricte des types passés aux fonctions","Active le mode production","Désactive les warnings","Active le JIT compiler"],
        answer: 0,
        expl: "Sans strict_types, PHP convertit silencieusement \"5\" en 5. Avec strict_types=1, passer une chaîne à un paramètre int lève une TypeError."
      },
      {
        q: "Quelle syntaxe PHP 8 remplace avantageusement switch/case ?",
        choices: ["select()","when()","match()","case()"],
        answer: 2,
        expl: "match() est plus strict (comparaison identique ===), retourne une valeur, et lève UnhandledMatchError si aucun bras ne correspond."
      },
      {
        q: "Que sont les \"named arguments\" PHP 8.0 ?",
        choices: ["Des arguments avec valeurs par défaut","Des arguments typés obligatoires","Des arguments constants","Des arguments passés par nom plutôt que par position"],
        answer: 3,
        expl: "htmlspecialchars(string: $s, encoding: 'UTF-8') — on peut sauter des arguments optionnels et améliorer la lisibilité."
      },
      {
        q: "Quelle est la particularité d'une propriété `readonly` PHP 8.1 ?",
        choices: ["Elle ne peut pas être typée","Elle ne peut être assignée qu'une seule fois, dans le constructeur","Elle est automatiquement statique","Elle est public par défaut"],
        answer: 1,
        expl: "readonly garantit l'immuabilité après initialisation. Toute tentative de réassignation lève Error."
      },
      {
        q: "Que fait le constructor promotion PHP 8.0 ?",
        choices: ["Déclare ET initialise une propriété depuis le paramètre du constructeur","Appelle le constructeur du parent automatiquement","Crée un constructeur statique","Rend le constructeur public"],
        answer: 0,
        expl: "public function __construct(public readonly string $name) évite de déclarer la propriété séparément et de faire $this->name = $name."
      },
      {
        q: "Quel opérateur PHP 8.0 remplace `isset($a) ? $a->b : null` ?",
        choices: ["$a??->b","$a->?b","$a?->b","$a->b??"],
        answer: 2,
        expl: "L'opérateur nullsafe ?-> court-circuite la chaîne si la variable est null, sans lever d'erreur."
      },
      {
        q: "Comment déclarer un enum backed string en PHP 8.1 ?",
        choices: ["enum Status { case Active = 'active'; }","enum Status extends string { case Active; }","string enum Status { Active; }","enum Status: string { case Active = 'active'; }"],
        answer: 3,
        expl: "Un \"backed enum\" associe chaque case à une valeur scalaire. Status::from('active') retourne Status::Active. Status::Active->value retourne 'active'."
      },
      {
        q: "Quelle commande Composer installe les dépendances de production uniquement ?",
        choices: ["composer install --no-dev","composer install --production","composer update --prod","composer require --only-prod"],
        answer: 0,
        expl: "--no-dev exclut le bloc require-dev du composer.json. Utilisé dans les images Docker de production."
      },
      {
        q: "Que fait `array_map(fn($x) => $x * 2, $tableau)` ?",
        choices: ["Filtre les éléments du tableau","Trie le tableau","Applique la fonction à chaque élément et retourne un nouveau tableau","Réduit le tableau à une valeur"],
        answer: 2,
        expl: "array_map est l'équivalent PHP de .map() en JS. array_filter filtre, array_reduce réduit."
      },
      {
        q: "Qu'est-ce qu'un Fiber PHP 8.1 ?",
        choices: ["Un type de tableau spécial","Un mécanisme de compression","Une extension de classe abstraite","Une coroutine permettant de suspendre/reprendre l'exécution d'un bloc de code"],
        answer: 3,
        expl: "Les Fibers sont la base de l'async PHP. ReactPHP et Amp les utilisent pour l'I/O non-bloquant sans async/await syntaxique."
      }
    ]
  },

  LA02: {
    id: 'LA02', emoji: '🔴', titre: 'Laravel Fondamentaux', couleur: '#FF2D20',
    questions: [
      {
        q: "Quel fichier contient les variables d'environnement d'une app Laravel ?",
        choices: ["config/app.php","bootstrap/app.php",".env","storage/env.php"],
        answer: 2,
        expl: "Le fichier .env n'est jamais committé (.gitignore). On copie .env.example. Les valeurs sont lues via env('KEY') ou config()."
      },
      {
        q: "Quelle commande crée un controller resource complet ?",
        choices: ["php artisan make:controller Article","php artisan create:controller --all ArticleController","php artisan controller:resource Article","php artisan make:controller ArticleController --resource"],
        answer: 3,
        expl: "--resource génère les 7 méthodes : index, create, store, show, edit, update, destroy. --api génère sans create/edit (pour une API pure)."
      },
      {
        q: "Quelle route génère automatiquement toutes les routes CRUD pour une API ?",
        choices: ["Route::apiResource('articles', ArticleController::class)","Route::resource('articles', ArticleController::class)","Route::crud('articles', ArticleController::class)","Route::rest('articles', ArticleController::class)"],
        answer: 0,
        expl: "apiResource génère 5 routes (sans les routes create/edit qui servent les formulaires HTML). resource en génère 7."
      },
      {
        q: "Que fait `php artisan route:list` ?",
        choices: ["Crée un fichier de routes","Affiche toutes les routes enregistrées avec méthode, URI, nom, controller","Optimise les routes en cache","Supprime les routes orphelines"],
        answer: 1,
        expl: "Très utile pour déboguer. --path=api filtre sur un préfixe. php artisan route:cache optimise pour la prod."
      },
      {
        q: "Comment accéder à un paramètre de route `{id}` dans un controller ?",
        choices: ["$_GET['id']","request()->route('id')","En déclarant le paramètre typé dans la méthode : public function show(string $id)","$this->params['id']"],
        answer: 2,
        expl: "Laravel injecte automatiquement les paramètres de route dans la méthode du controller. Avec Route Model Binding : public function show(Article $article) → objet complet."
      },
      {
        q: "Quelle façade Laravel permet d'envoyer un email ?",
        choices: ["Mail::to($user)->send(new WelcomeMail())","Notification::mail()","Email::send($user, 'welcome')","SMTP::dispatch()"],
        answer: 0,
        expl: "La façade Mail utilise la classe Mailable. En développement, Mailpit capture les emails pour les inspecter sans les envoyer."
      },
      {
        q: "Que retourne `response()->json(['data' => $items], 201)` ?",
        choices: ["Une vue Blade encodée en JSON","Un redirect avec flash data JSON","Un stream de données JSON","Une réponse HTTP 201 avec body JSON et Content-Type: application/json"],
        answer: 3,
        expl: "response()->json() encode automatiquement en JSON et ajoute le header Content-Type: application/json. Le 2ème paramètre est le code HTTP."
      },
      {
        q: "Dans quel dossier se trouvent les controllers Laravel par convention ?",
        choices: ["src/Controllers/","app/Controllers/","app/Http/Controllers/","routes/Controllers/"],
        answer: 2,
        expl: "La structure app/Http/ contient Controllers, Middleware, Requests. app/Models/ pour les modèles. app/Services/ est une convention non imposée."
      },
      {
        q: "Quelle méthode valide les données d'une requête et lève une exception si invalide ?",
        choices: ["$request->validate(['field' => 'required|string|max:255'])","$request->check()","Validator::assert($request)","$request->rules()"],
        answer: 0,
        expl: "validate() retourne les données validées (tableau). Si la validation échoue, Laravel retourne automatiquement une réponse 422 avec les erreurs (API) ou redirige (web)."
      },
      {
        q: "Que fait `php artisan tinker` ?",
        choices: ["Optimise l'application pour la production","Analyse les vulnérabilités de sécurité","Génère la documentation automatique","Ouvre un REPL interactif avec accès à toute l'application Laravel"],
        answer: 3,
        expl: "Tinker utilise PsySH. On peut tester du code Eloquent, créer des instances, appeler des services — directement dans le contexte de l'app."
      }
    ]
  },

  LA03: {
    id: 'LA03', emoji: '🗒️', titre: 'Blade & Vues', couleur: '#f97316',
    questions: [
      {
        q: "Quelle syntaxe Blade échappe les caractères HTML ?",
        choices: ["{! $variable !}","{# $variable #}","{{ $variable }}","<% $variable %>"],
        answer: 2,
        expl: "{{ }} échappe (htmlspecialchars). {!! !!} n'échappe pas (dangereux avec contenu utilisateur). Toujours utiliser {{ }} par défaut."
      },
      {
        q: "Comment inclure une section d'un layout parent dans Blade ?",
        choices: ["@extends('layouts.app') + @section('content')","@include('parent')","@layout('app') + @block('content')","@use('layouts/app') + @fill('content')"],
        answer: 0,
        expl: "@extends déclare le layout parent. @section('nom')...@endsection remplace le @yield('nom') correspondant dans le layout."
      },
      {
        q: "Comment créer un composant Blade anonyme `<x-alert>` ?",
        choices: ["php artisan make:view alert","php artisan make:component alert --anonymous","php artisan blade:component alert","Créer resources/views/components/alert.blade.php"],
        answer: 3,
        expl: "Un composant anonyme est un simple fichier Blade dans components/. Un composant de classe (make:component) a aussi une classe PHP dans app/View/Components/."
      },
      {
        q: "Quelle directive affiche du contenu uniquement pour les utilisateurs connectés ?",
        choices: ["@connected","@auth ... @endauth","@loggedin ... @endloggedin","@user ... @enduser"],
        answer: 1,
        expl: "@auth = utilisateur connecté. @guest = visiteur non connecté. On peut préciser le guard : @auth('admin')."
      },
      {
        q: "Comment passer des données à un composant Blade ?",
        choices: ["<x-card data=\"$title\">","<x-card title=\"{{ $title }}\">","<x-card :title=\"$title\"> avec @props(['title']) dans le composant","<x-card pass:title=\"$title\">"],
        answer: 2,
        expl: "Le préfixe : évalue l'expression PHP. Sans :, c'est une chaîne littérale. @props déclare les variables attendues avec valeurs par défaut optionnelles."
      },
      {
        q: "Quelle directive Blade protège contre les failles CSRF dans un formulaire ?",
        choices: ["@csrf","@secure","@token","@protect"],
        answer: 0,
        expl: "@csrf génère un input hidden _token que Laravel vérifie sur chaque requête POST/PUT/DELETE. Sans lui, la requête est rejetée avec 419."
      },
      {
        q: "Comment implémenter une méthode HTTP PUT dans un formulaire HTML ?",
        choices: ["<form method=\"PUT\">","<form method=\"POST\" action-method=\"PUT\">","<input type=\"hidden\" method=\"PUT\">","<form method=\"POST\"> + @method('PUT')"],
        answer: 3,
        expl: "HTML ne supporte que GET et POST. Laravel lit le champ _method pour simuler PUT/PATCH/DELETE."
      },
      {
        q: "Que fait `{{ $loop->iteration }}` dans une boucle `@foreach` ?",
        choices: ["Retourne l'index (commence à 0)","Retourne la longueur du tableau","Retourne le numéro d'itération (commence à 1)","Retourne l'objet courant"],
        answer: 2,
        expl: "$loop est injecté par Blade. Propriétés : index (0-based), iteration (1-based), first, last, even, odd, count, depth."
      },
      {
        q: "Comment afficher un message d'erreur de validation Blade ?",
        choices: ["@error('field') {{ $message }} @enderror","{{ $errors->first('field') }}","@if(error('field')) ... @endif","{{ validation_error('field') }}"],
        answer: 0,
        expl: "@error vérifie si le champ a une erreur et expose $message. Aussi : $errors->has('field') et $errors->get('field')."
      },
      {
        q: "Quel est le rôle de `@stack('scripts')` dans Blade ?",
        choices: ["Importe jQuery automatiquement","Concatène tous les scripts en un seul fichier","Retarde le chargement des scripts","Définit un point d'injection où les @push des vues enfants seront insérés"],
        answer: 3,
        expl: "@stack dans le layout + @push('scripts') dans une vue enfant permet à chaque page d'injecter ses scripts spécifiques sans modifier le layout."
      }
    ]
  },

  LA04: {
    id: 'LA04', emoji: '🗄️', titre: 'Eloquent ORM', couleur: '#14b8a6',
    questions: [
      {
        q: "Comment définir qu'un champ Eloquent est castable en tableau PHP ?",
        choices: ["protected $arrays = ['options']","protected $json = ['options']","protected $casts = ['options' => 'array']","public function options(): Attribute { return Attribute::get(fn($v) => json_decode($v)); }"],
        answer: 2,
        expl: "$casts convertit automatiquement JSON↔array. Laravel 10+ supporte aussi AsCollection, AsEnumArrayObject, etc."
      },
      {
        q: "Quelle relation Eloquent représente \"un Post appartient à un User\" ?",
        choices: ["return $this->belongsTo(User::class)","return $this->hasOne(User::class)","return $this->hasMany(User::class)","return $this->morphTo(User::class)"],
        answer: 0,
        expl: "belongsTo est du côté qui possède la clé étrangère. hasOne/hasMany est du côté parent. La FK user_id est dans la table posts."
      },
      {
        q: "Que fait `Post::with('author', 'tags')->paginate(15)` ?",
        choices: ["Filtre les posts par auteur et tags","Joint les tables SQL avec JOIN","Précharge les posts en cache","Charge les relations author et tags en eager loading, évitant le problème N+1"],
        answer: 3,
        expl: "Sans with(), accéder à $post->author dans une boucle génère 1 requête par post (N+1). Avec with(), Eloquent fait 1 requête supplémentaire par relation."
      },
      {
        q: "Quelle méthode Eloquent crée OU retourne un enregistrement existant selon les critères ?",
        choices: ["Post::create($data)","Post::firstOrCreate(['slug' => $slug], $data)","Post::findOrFail($slug)","Post::updateOrInsert(['slug' => $slug])"],
        answer: 1,
        expl: "firstOrCreate : cherche d'abord, crée si inexistant. updateOrCreate : met à jour si trouvé, crée sinon. upsert pour des opérations en masse."
      },
      {
        q: "Quelle commande génère une migration ET un modèle en même temps ?",
        choices: ["php artisan make:model Post -m","php artisan make:migration --with-model Post","php artisan make:model Post --all","Les deux commandes sont séparées obligatoirement"],
        answer: 0,
        expl: "php artisan make:model Post -m (ou --migration) crée le modèle ET la migration. Flags utiles : -f (factory), -s (seeder), -c (controller), -a (all)."
      },
      {
        q: "Comment accéder à une colonne de la table pivot dans une relation N:N ?",
        choices: ["$tag->pivot directement sans configuration","->withPivot('created_at') dans la relation + $post->tags()->first()->pivot->created_at","$post->tags->pivot","Pivot::find($postId, $tagId)"],
        answer: 1,
        expl: "Par défaut le pivot n'expose que les FK. withPivot('col') l'expose. withTimestamps() ajoute created_at/updated_at sur la pivot."
      },
      {
        q: "Que fait `Post::factory()->count(50)->create()` ?",
        choices: ["Génère 50 posts en mémoire sans les sauvegarder","Crée un post et 50 commentaires associés","Simule 50 requêtes GET sur /posts","Génère et sauvegarde 50 posts en base avec des données fake"],
        answer: 3,
        expl: "->make() génère sans sauvegarder. ->create() sauvegarde. ->raw() retourne un tableau PHP. ->createMany([...]) crée avec des données personnalisées."
      },
      {
        q: "Qu'est-ce qu'un scope Eloquent `scopePublished($query)` ?",
        choices: ["Un middleware qui filtre les requêtes HTTP","Un observer qui s'exécute avant la création","Une méthode qui encapsule une contrainte de requête réutilisable","Un cast personnalisé"],
        answer: 2,
        expl: "Post::published()->latest()->paginate() — le scope scopePublished ajoute ->where('status', 'published'). Les scopes globaux s'appliquent automatiquement."
      },
      {
        q: "Quel trait Eloquent active la suppression douce (soft delete) ?",
        choices: ["use SoftDeletes","use SoftDestroy","use SafeDelete","use TrashableModel"],
        answer: 0,
        expl: "SoftDeletes remplit deleted_at au lieu de supprimer. Post::withTrashed() inclut les soft deleted. Post::onlyTrashed() les liste. ->restore() les récupère."
      },
      {
        q: "Comment forcer un ordre par défaut sur tous les résultats d'un model ?",
        choices: ["Ajouter ->orderBy() à chaque query","Utiliser un Global Scope avec ->orderBy() dans apply()","Surcharger all() dans le model","Définir $defaultOrder dans le model"],
        answer: 1,
        expl: "Un Global Scope implémente Scope::apply(). Il s'applique automatiquement à toutes les requêtes sauf si désactivé avec ->withoutGlobalScope(MonScope::class)."
      }
    ]
  },

  LA05: {
    id: 'LA05', emoji: '🔐', titre: 'Middleware & Auth', couleur: '#f0c419',
    questions: [
      {
        q: "Où s'enregistre un middleware dans Laravel 11 ?",
        choices: ["bootstrap/app.php via ->withMiddleware()","app/Http/Kernel.php","config/middleware.php","routes/middleware.php"],
        answer: 0,
        expl: "Laravel 11 a supprimé Kernel.php. L'enregistrement se fait dans bootstrap/app.php. Les alias, groupes et middleware globaux y sont configurés."
      },
      {
        q: "Que retourne un middleware pour laisser passer la requête ?",
        choices: ["return true","return $next($request)","return $request->continue()","return response()->pass()"],
        answer: 1,
        expl: "$next($request) passe la requête au middleware suivant (ou au controller si c'est le dernier). On peut aussi modifier la réponse après."
      },
      {
        q: "Quelle méthode vérifie une Gate dans un controller Laravel ?",
        choices: ["Gate::check('update-post', $post)","Auth::can('update-post')","$this->authorize('update', $post)","$request->user()->allowed('update', $post)"],
        answer: 2,
        expl: "$this->authorize() lève une AuthorizationException (403) si refusé. Gate::allows() retourne bool sans exception. @can est la version Blade."
      },
      {
        q: "Où définit-on les politiques (Policies) d'autorisation ?",
        choices: ["config/policies.php","Dans le modèle concerné","Dans routes/policies.php","Dans app/Policies/ + auto-discovery basé sur le nom du modèle"],
        answer: 3,
        expl: "Laravel découvre automatiquement PostPolicy pour le modèle Post. On peut aussi enregistrer manuellement dans AppServiceProvider::boot()."
      },
      {
        q: "Que fait `auth()->user()` si personne n'est connecté ?",
        choices: ["Retourne null","Lève une exception","Retourne un utilisateur guest","Redirige vers /login"],
        answer: 0,
        expl: "auth()->user() retourne l'utilisateur courant ou null. Pour forcer l'authentification, utiliser le middleware auth qui redirige vers /login."
      },
      {
        q: "Comment créer un token Sanctum avec des abilities (scopes) spécifiques ?",
        choices: ["$user->createToken('mobile', scopes: ['read-tasks'])","$user->createToken('mobile', ['read-tasks', 'create-tasks'])","Sanctum::token($user)->abilities(['read-tasks'])","$user->token()->withAbilities(['read-tasks'])"],
        answer: 1,
        expl: "Le 2ème paramètre de createToken() est le tableau d'abilities. Dans les routes : $request->user()->tokenCan('read-tasks') vérifie l'ability."
      },
      {
        q: "Quelle middleware Laravel gère le throttling (rate limiting) des requêtes ?",
        choices: ["RateLimit","limit:60","throttle:60,1","ratelimit:60,1"],
        answer: 2,
        expl: "throttle:60,1 autorise 60 requêtes par minute. Retourne 429 si dépassé. On peut définir des rate limiters nommés avec RateLimiter::for('api', fn($req) => ...)."
      },
      {
        q: "Comment récupérer les données flash après une redirection en Blade ?",
        choices: ["{{ $flash->success }}","{{ flash()->get('success') }}","@flash('success')","@if(session('success')) {{ session('success') }} @endif"],
        answer: 3,
        expl: "->with('success', 'Message') dans le controller stocke en session flash. session('success') le récupère une seule fois."
      },
      {
        q: "Que fait la méthode `before()` dans une Policy Laravel ?",
        choices: ["Court-circuite toutes les autres vérifications (ex: accès total pour les admins)","S'exécute avant la requête HTTP","Initialise les données du modèle","Valide les données avant autorisation"],
        answer: 0,
        expl: "before(User $user, string $ability) retourne true pour bypasser les autres méthodes. Utile pour donner tous les droits aux admins."
      },
      {
        q: "Que génère `php artisan breeze:install blade` ?",
        choices: ["Seulement les routes d'authentification","Un système d'auth complet (login, register, reset password) avec vues Blade et Tailwind","Un fichier de config auth.php","Des middlewares d'authentification uniquement"],
        answer: 1,
        expl: "Breeze installe les controllers, vues Blade, routes et migrations pour une auth complète. Alternative : Jetstream (plus complet), Fortify (headless)."
      }
    ]
  },

  LA06: {
    id: 'LA06', emoji: '⚡', titre: 'API REST & Sanctum', couleur: '#3fb950',
    questions: [
      {
        q: "Que fait `php artisan make:resource TaskResource` ?",
        choices: ["Crée un controller pour les tâches","Génère les routes API automatiquement","Crée une classe qui transforme un modèle en tableau JSON structuré","Crée une migration pour la table tasks"],
        answer: 2,
        expl: "TaskResource extends JsonResource. La méthode toArray() définit la structure JSON. ->whenLoaded('project') inclut la relation seulement si chargée."
      },
      {
        q: "Quel code HTTP doit retourner `POST /api/tasks` en cas de succès ?",
        choices: ["201 Created","200 OK","204 No Content","202 Accepted"],
        answer: 0,
        expl: "201 signale la création d'une ressource. Retourner la ressource créée dans le body est une bonne pratique. response()->json($resource, 201)."
      },
      {
        q: "Comment valider une requête API avec un code HTTP approprié automatiquement ?",
        choices: ["Utiliser $request->check()","Créer une FormRequest avec rules() — Laravel retourne 422 JSON automatiquement","Valider manuellement et retourner response()->json(['error'...])","Utiliser Validator::make() avec try/catch"],
        answer: 1,
        expl: "Laravel détecte que la requête attend du JSON (Accept: application/json) et retourne automatiquement les erreurs en JSON au lieu de rediriger."
      },
      {
        q: "Quelle méthode API Resource inclut une relation uniquement si elle est chargée ?",
        choices: ["$this->relation('project')","$this->include('project')","$this->ifLoaded('project', ProjectResource::class)","$this->whenLoaded('project')"],
        answer: 3,
        expl: "whenLoaded évite de déclencher une requête supplémentaire si la relation n'a pas été eager-loadée. Retourne MissingValue (exclu du JSON) si non chargée."
      },
      {
        q: "Comment paginer une API et inclure les métadonnées `total`, `last_page` ?",
        choices: ["Task::all()->paginate(15)","response()->json(['data' => Task::all(), 'total' => Task::count()])","TaskResource::collection(Task::paginate(15)) avec ResourceCollection","Task::cursor(15)"],
        answer: 2,
        expl: "JsonResource::collection() sur un résultat paginate() génère automatiquement data, links et meta (total, last_page, etc.)."
      },
      {
        q: "Quel middleware protège les routes API avec Sanctum ?",
        choices: ["auth:sanctum","auth:jwt","api:auth","token:sanctum"],
        answer: 0,
        expl: "Route::middleware('auth:sanctum')->group(fn() => ...) protège les routes. Le token doit être envoyé en header Authorization: Bearer <token>."
      },
      {
        q: "Comment retourner une erreur 404 en JSON dans un controller API ?",
        choices: ["return response(404)","return response()->error(404)","throw new HttpException(404)","abort(404) ou throw new ModelNotFoundException — géré automatiquement en JSON"],
        answer: 3,
        expl: "Laravel détecte Accept: application/json et retourne les erreurs en JSON. findOrFail() lève automatiquement ModelNotFoundException → 404 JSON."
      },
      {
        q: "Quelle est la différence entre `paginate()` et `cursorPaginate()` ?",
        choices: ["cursorPaginate est plus lent","paginate utilise OFFSET SQL (lent sur grandes tables), cursorPaginate utilise un curseur (rapide)","cursorPaginate ne retourne pas le total","Aucune différence"],
        answer: 1,
        expl: "cursorPaginate encode la position dans le curseur (souvent id ou created_at). Plus performant sur 1M+ lignes mais ne permet pas d'aller à une page arbitraire."
      },
      {
        q: "Comment versionner une API Laravel en `/api/v1` ?",
        choices: ["Créer un dossier routes/v1.php","Ajouter version: v1 dans config/api.php","Route::prefix('v1')->group(base_path('routes/api_v1.php')) dans bootstrap/app.php","Préfixer chaque route manuellement"],
        answer: 2,
        expl: "On crée routes/api_v1.php avec les routes v1 et on le monte sous /api/v1. Les nouvelles versions ajoutent routes/api_v2.php sans casser v1."
      },
      {
        q: "Que retourne `$user->tokens()->delete()` dans Sanctum ?",
        choices: ["Révoque tous les tokens API de l'utilisateur (logout global)","Supprime uniquement le token courant","Désactive le compte utilisateur","Retourne la liste des tokens supprimés"],
        answer: 0,
        expl: "$user->currentAccessToken()->delete() révoque le token courant seulement. $user->tokens()->delete() révoque tous les tokens (déconnexion de tous les appareils)."
      }
    ]
  },

  LA07: {
    id: 'LA07', emoji: '🧪', titre: 'Tests PHPUnit', couleur: '#79c0ff',
    questions: [
      {
        q: "Que fait le trait `RefreshDatabase` dans un test Laravel ?",
        choices: ["Recharge les factories","Vide le cache de la DB","Crée une DB en mémoire","Réinitialise la base de données à chaque test (migrations + rollback)"],
        answer: 3,
        expl: "RefreshDatabase exécute toutes les migrations avant le test et fait un rollback après. DatabaseTransactions utilise des transactions (plus rapide)."
      },
      {
        q: "Comment tester qu'une route API retourne le bon statut HTTP ?",
        choices: ["$this->get('/api/tasks')->assertStatus(200)","$this->assertEquals(200, $response->status())","$response->status === 200","$this->assertTrue($response->isOk())"],
        answer: 0,
        expl: "Laravel fournit des assertions fluides : assertOk() (200), assertCreated() (201), assertNoContent() (204), assertUnauthorized() (401), assertForbidden() (403)."
      },
      {
        q: "Comment simuler un utilisateur authentifié dans un test ?",
        choices: ["Auth::login($user) avant le test","$this->actingAs($user)->get('/api/me')","$this->withAuth($user)->get('/api/me')","$this->login($user) + $this->get('/api/me')"],
        answer: 1,
        expl: "actingAs($user) peut prendre un 2ème paramètre guard : actingAs($user, 'sanctum') pour l'auth Sanctum."
      },
      {
        q: "Que vérifie `$this->assertDatabaseHas('tasks', ['title' => 'Fix bug'])` ?",
        choices: ["Que la table tasks a été créée","Que tous les enregistrements ont ce title","Qu'il existe au moins un enregistrement avec ce title dans la table tasks","Que la migration a bien ajouté la colonne title"],
        answer: 2,
        expl: "assertDatabaseHas fait un SELECT WHERE et vérifie qu'au moins une ligne correspond. assertDatabaseMissing vérifie l'absence. assertDatabaseCount vérifie le nombre."
      },
      {
        q: "Comment tester qu'un mail a été envoyé sans le envoyer réellement ?",
        choices: ["Mail::enable(false) + vérifier les logs","config(['mail.driver' => 'test'])","$this->withoutMail()->get(...)","Mail::fake() avant le test + Mail::assertSent(WelcomeMail::class)"],
        answer: 3,
        expl: "Mail::fake() intercepte tous les mails. Mail::assertSent(Class::class, fn($mail) => $mail->hasTo($user->email)) vérifie le destinataire."
      },
      {
        q: "Que fait `$this->assertJsonPath('data.0.title', 'Premier article')` ?",
        choices: ["Vérifie la valeur au chemin dot-notation dans le JSON de la réponse","Vérifie que le JSON contient un champ title","Parse le JSON et compare l'objet entier","Vérifie que le champ title est requis"],
        answer: 0,
        expl: "assertJsonPath utilise la notation pointée pour naviguer dans le JSON. data.0.title = premier élément du tableau data, champ title."
      },
      {
        q: "Comment créer un utilisateur admin dans un test ?",
        choices: ["User::where('role', 'admin')->first()","User::factory()->state(['role' => 'admin'])->create()","User::factory()->hasRole('admin')->create()","AdminUser::factory()->create()"],
        answer: 1,
        expl: ".state() surcharge des attributs spécifiques. Alternativement, définir ->admin() dans la factory : public function admin(): static { return $this->state(['role' => 'admin']); }"
      },
      {
        q: "Que fait `Queue::fake()` dans un test ?",
        choices: ["Simule une queue lente","Exécute les jobs de manière synchrone","Empêche les jobs d'être envoyés réellement + permet d'asserter qu'ils ont été dispatchés","Vide la queue"],
        answer: 2,
        expl: "Queue::fake() puis Queue::assertPushed(ProcessUpload::class). Pour exécuter les jobs en test : config(['queue.default' => 'sync'])."
      },
      {
        q: "Quelle assertion vérifie qu'une réponse JSON contient les clés attendues ?",
        choices: ["$response->assertJsonKeys(['id', 'title'])","$response->assertJsonHasKeys(['id', 'title'])","$response->assertSchema(['id', 'title'])","$response->assertJsonStructure(['id', 'title', 'author' => ['id', 'name']])"],
        answer: 3,
        expl: "assertJsonStructure vérifie la présence des clés (pas les valeurs). Pour vérifier valeurs : assertJson(['title' => 'Mon titre']) ou assertJsonPath."
      },
      {
        q: "Comment mesurer la couverture de code des tests Laravel ?",
        choices: ["php artisan test --coverage (requiert Xdebug ou PCOV)","php artisan test:coverage","phpunit --coverage-text","composer test-coverage"],
        answer: 0,
        expl: "--coverage génère le rapport dans le terminal. --coverage-html=coverage/ génère un rapport HTML. --min=80 fait échouer si la couverture est < 80%."
      }
    ]
  },

  LA08: {
    id: 'LA08', emoji: '🐳', titre: 'Queues & Déploiement', couleur: '#0db7ed',
    questions: [
      {
        q: "Comment dispatcher un job en background Laravel ?",
        choices: ["new ProcessEmail($user)->run()","Queue::push(new ProcessEmail($user))","ProcessEmail::dispatch($user) ou dispatch(new ProcessEmail($user))","ProcessEmail::handle($user)"],
        answer: 2,
        expl: "dispatch() envoie le job dans la queue. ProcessEmail::dispatchSync($user) l'exécute synchronement. ->delay(now()->addMinutes(10)) le reporte."
      },
      {
        q: "Quelle commande démarre le worker de queue Laravel ?",
        choices: ["php artisan queue:start","php artisan queue:work","php artisan jobs:run","php artisan queue:process"],
        answer: 1,
        expl: "queue:work traite les jobs en continu. queue:listen recharge après chaque job (plus lent). En prod, Supervisor maintient le processus actif. Horizon remplace les deux."
      },
      {
        q: "Que fait `php artisan schedule:run` ?",
        choices: ["Exécute les tâches planifiées dont l'heure est due","Lance tous les jobs immédiatement","Configure le cron système","Redémarre le scheduler"],
        answer: 0,
        expl: "Le cron système appelle php artisan schedule:run toutes les minutes. Laravel vérifie quelles tâches doivent s'exécuter. schedule:work pour dev sans cron."
      },
      {
        q: "Comment envoyer une notification à un utilisateur via mail ET base de données ?",
        choices: ["$user->sendMail(new Notif()) + $user->saveNotif(new Notif())","Notification::send($user, 'mail', new TaskAssigned())","Mail::to($user)->queue() + $user->notifications()->create()","$user->notify(new TaskAssigned($task)) avec via() { return ['mail','database']; }"],
        answer: 3,
        expl: "via() déclare les canaux. toMail() construit le MailMessage. toDatabase() retourne un tableau stocké dans la table notifications."
      },
      {
        q: "Quelle est la bonne pratique pour les secrets dans un Dockerfile Laravel ?",
        choices: ["Les mettre en ARG dans le Dockerfile","Les chiffrer avec php artisan key:generate","Ne jamais les mettre dans l'image — injecter via variables d'env au runtime","Les stocker dans config/secrets.php (gitignorés)"],
        answer: 2,
        expl: "Un ARG ou ENV dans le Dockerfile est visible dans les layers de l'image. Injecter via docker run -e APP_KEY=... ou Kubernetes Secrets."
      },
      {
        q: "Que fait `php artisan optimize` en production ?",
        choices: ["Optimise les images du projet","Met en cache les routes, config, vues et events pour de meilleures performances","Minifie le CSS et JS","Supprime les fichiers de log"],
        answer: 1,
        expl: "optimize exécute route:cache, config:cache, view:cache, event:cache. Doit être lancé après chaque déploiement. optimize:clear pour effacer les caches."
      },
      {
        q: "Que fait `$job->tries = 3` dans un Job Laravel ?",
        choices: ["Réessaie le job jusqu'à 3 fois si une exception est levée","Exécute le job 3 fois en parallèle","Timeout du job en 3 secondes","Exécute le job dans 3 minutes"],
        answer: 0,
        expl: "Après $tries échecs, le job est envoyé dans la dead letter queue. $backoff = [1, 5, 10] configure les délais entre tentatives en secondes."
      },
      {
        q: "Quel service Laravel gère et supervise les queues avec un dashboard ?",
        choices: ["Laravel Telescope","Laravel Scout","Laravel Echo","Laravel Horizon"],
        answer: 3,
        expl: "Horizon surveille les workers Redis, affiche les métriques, les jobs failed/completed, et permet de balancer la charge entre queues. Nécessite Redis."
      },
      {
        q: "Quelle instruction Dockerfile copie SEULEMENT les dépendances de production ?",
        choices: ["COPY vendor/ vendor/","COPY --production vendor/ vendor/","RUN composer install --no-dev --optimize-autoloader","RUN composer require --production"],
        answer: 2,
        expl: "--no-dev exclut require-dev. --optimize-autoloader génère un classmap optimisé. Dans un multi-stage, on copie le dossier vendor/ du builder vers le runner."
      },
      {
        q: "Que configure `->withoutOverlapping()` sur une tâche schedulée ?",
        choices: ["Exécute la tâche une seule fois","Empêche une nouvelle instance de démarrer si la précédente tourne encore","Désactive la tâche en production","Exécute la tâche en background"],
        answer: 1,
        expl: "withoutOverlapping() utilise un verrou atomique (cache). Si le job précédent n'a pas terminé, le suivant est ignoré. ->runInBackground() l'exécute sans bloquer le scheduler."
      }
    ]
  },

  LAFINAL: {
    id: 'LAFINAL', emoji: '🏆', titre: 'QCM Final Laravel', couleur: '#f78166',
    questions: [
      {
        q: "Quelle est l'architecture complète d'une requête Laravel (ordre correct) ?",
        choices: ["Route → Controller → Middleware → Response","Router → Middleware → Kernel → Controller","index.php → Controller → Middleware → Route","public/index.php → Kernel → Middleware → Router → Controller → Response"],
        answer: 3,
        expl: "Toute requête entre par public/index.php qui bootstrap l'app, passe par le Kernel (middleware globaux), est routée, passe les middleware de route, puis atteint le controller."
      },
      {
        q: "Pourquoi utiliser `FormRequest` plutôt que `$request->validate()` directement ?",
        choices: ["Séparation des responsabilités : validation extraite du controller, réutilisable, testable","FormRequest est plus rapide","FormRequest supporte plus de règles","FormRequest fonctionne aussi avec les tests"],
        answer: 0,
        expl: "StorePostRequest::authorize() + ::rules() = SRP respecté. Le controller ne contient que la logique métier. La FormRequest peut être testée unitairement."
      },
      {
        q: "Quel design pattern Eloquent met en oeuvre `Post::published()->latest()->get()` ?",
        choices: ["Repository pattern","Query Scope pattern (Builder pattern fluent)","Observer pattern","Decorator pattern"],
        answer: 1,
        expl: "Les scopes Eloquent utilisent le builder pattern : chaque méthode modifie et retourne le query builder. La chaîne se lit comme une phrase anglaise."
      },
      {
        q: "Comment éviter le problème N+1 dans une API qui retourne des posts avec leurs auteurs ?",
        choices: ["Utiliser Post::all() + boucle PHP pour les auteurs","Stocker le nom de l'auteur directement dans la table posts","Post::with('author')->paginate(15) — eager loading en une requête","Utiliser select_related() (Django)"],
        answer: 2,
        expl: "Sans with() : 1 requête pour les posts + N requêtes pour les auteurs. Avec with() : 2 requêtes au total (1 posts + 1 auteurs avec WHERE IN)."
      },
      {
        q: "Que fait `Policy::before()` pour un utilisateur admin ?",
        choices: ["Empêche l'admin d'accéder à certaines ressources","Initialise les données avant l'autorisation","Journalise les accès admin","Retourner true bypasse toutes les autres vérifications de la Policy pour l'admin"],
        answer: 3,
        expl: "public function before(User $user): ?bool { if ($user->isAdmin()) return true; return null; } — retourner null continue vers les méthodes spécifiques."
      },
      {
        q: "Comment structurer une réponse d'erreur API Laravel cohérente ?",
        choices: ["Personnaliser renderable() dans bootstrap/app.php pour retourner JSON structuré","Laisser Laravel retourner ses erreurs par défaut","Utiliser try/catch dans chaque controller","Créer un middleware qui intercepte les exceptions"],
        answer: 0,
        expl: "->withExceptions(function ($exceptions) { $exceptions->render(fn(Exception $e, $req) => response()->json([...])); }) centralise la gestion d'erreurs."
      },
      {
        q: "Quelle différence entre `Mail::fake()` et `config(['mail.mailer' => 'log'])` dans les tests ?",
        choices: ["Aucune différence","log envoie vers les fichiers mais les deux sont équivalents pour tester","Mail::fake() permet d'asserter l'envoi dans le test, log envoie vers les logs sans assertion","Mail::fake() envoie réellement les mails"],
        answer: 2,
        expl: "Mail::fake() stocke les mails en mémoire et expose Mail::assertSent/assertNotSent. log écrit dans storage/logs/ mais ne permet pas d'assertions PHPUnit."
      },
      {
        q: "Comment déployer zero-downtime une app Laravel sur un serveur ?",
        choices: ["Arrêter le serveur, uploader, redémarrer","Symlink + Laravel Envoyer / Deployer : nouvelle release active = changer le symlink","php artisan update --live","Remplacer les fichiers directement en FTP"],
        answer: 1,
        expl: "Le pattern : chaque déploiement crée un nouveau dossier releases/YYYYMMDD/, php artisan optimize, puis current/ pointe vers la nouvelle release via symlink atomique."
      },
      {
        q: "Quelle est la responsabilité de `TaskResource` vs `TaskCollection` ?",
        choices: ["Collection inclut plus de champs","Resource est pour l'API v1, Collection pour v2","Aucune différence","Resource transforme un objet unique, Collection transforme une liste (avec pagination)"],
        answer: 3,
        expl: "TaskResource::collection($tasks) utilise TaskResource pour chaque item. TaskCollection permet de personnaliser les métadonnées de la collection (wrapper, meta custom)."
      },
      {
        q: "Pourquoi mettre `APP_DEBUG=false` en production Laravel ?",
        choices: ["Empêche l'affichage des stack traces (chemins, variables, code) aux utilisateurs","Améliore les performances de 50%","Désactive les logs d'erreur","Réduit la consommation mémoire"],
        answer: 0,
        expl: "En debug mode, Laravel affiche une page d'erreur détaillée avec le code source, les variables, la config. En production, cela exposerait des informations sensibles."
      }
    ]
  }

};
