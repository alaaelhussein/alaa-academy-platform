<?php
/**
 * Module 02 — Laravel Fondamentaux
 * Exercices pratiques
 *
 * Instructions :
 * Ces exercices sont à implémenter dans un projet Laravel 11.
 * Chaque exercice correspond à un fichier PHP dans l'architecture Laravel.
 * Remplacez les commentaires // TODO par votre code.
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — Routes et Controller
// Fichier : routes/web.php + app/Http/Controllers/PostController.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un ResourceController PostController pour la ressource "posts".

Exigences :
- Route::resource('posts', PostController::class)
- La méthode index() retourne une vue avec des posts fictifs
- La méthode show(int $id) retourne une vue avec un seul post
- La méthode store(Request $request) valide : title (required, max 255), body (required)
- En cas de validation OK : redirect vers posts.index avec flash 'success'

Indices :
- php artisan make:controller PostController --resource
- $request->validate([...])
- return redirect()->route('posts.index')->with('success', '...')
*/

// TODO : implémenter PostController


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Requête et Réponse
// Fichier : app/Http/Controllers/ApiPostController.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un controller API qui retourne des réponses JSON.

Exigences :
- GET  /api/posts     → liste de posts (JSON, status 200)
- POST /api/posts     → créer un post (JSON, status 201)
- GET  /api/posts/{id} → un post (JSON, 200) ou erreur 404 avec message JSON
- DELETE /api/posts/{id} → supprimer (204 No Content)

La liste doit supporter :
- ?sort=asc|desc (tri sur created_at)
- ?limit=N (limiter le nombre de résultats, défaut 10)

TODO : implémenter ApiPostController
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Commande Artisan custom
// Fichier : app/Console/Commands/GenerateSlugCommand.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer une commande Artisan : posts:generate-slugs

Signature : posts:generate-slugs {--dry-run : Afficher sans modifier}

Comportement :
- Récupère tous les posts sans slug (slug IS NULL ou slug = '')
- Génère un slug à partir du titre avec Str::slug($title)
- Affiche chaque slug généré avec $this->line()
- Sans --dry-run : enregistre en base
- Avec --dry-run : affiche seulement, ne sauvegarde pas
- Affiche un résumé : "X slugs générés"

TODO : implémenter GenerateSlugCommand
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Configuration et .env
// Fichier : config/blog.php + AppServiceProvider.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un fichier de configuration custom pour le blog.

Exigences :
config/blog.php doit exposer :
- 'name'          => env('BLOG_NAME', 'Mon Blog')
- 'posts_per_page' => env('BLOG_POSTS_PER_PAGE', 15)
- 'allow_comments' => env('BLOG_ALLOW_COMMENTS', true)
- 'theme'         => env('BLOG_THEME', 'default')
- 'features' => ['drafts', 'tags', 'categories'] (liste fixe)

Dans AppServiceProvider::boot() :
- Si config('blog.allow_comments') est false, loguer un warning
- Utiliser config('blog.posts_per_page') dans le controller pour la pagination

TODO : créer config/blog.php et utiliser les valeurs
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Routes avancées
// Fichier : routes/web.php (suite)
// ────────────────────────────────────────────────────────────────────────────
/*
Implémenter les routes suivantes avec les contraintes appropriées :

1. GET /posts/{post:slug} → PostController@showBySlug
   - Route Model Binding sur le slug (pas l'ID)

2. GET /categories/{category}/posts → PostController@byCategory
   - Groupé sous le préfixe 'categories'
   - Nommée 'categories.posts'

3. Groupe admin :
   - Préfixe : /admin
   - Middleware : ['auth', 'role:admin']
   - Routes : GET /admin/posts (index), DELETE /admin/posts/{post} (destroy)

4. Route de redirection :
   - GET /blog → redirect vers /posts (permanente, code 301)

5. Route fallback (404 custom) :
   - Retourner une vue '404' avec status 404

TODO : écrire les routes
*/
