<?php
/**
 * Module 02 — Laravel Fondamentaux
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — PostController
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;

class PostController extends Controller
{
    // Posts fictifs pour la démo (sans BDD)
    private array $posts = [
        ['id' => 1, 'title' => 'Premier article', 'body' => 'Contenu du premier article.', 'slug' => 'premier-article'],
        ['id' => 2, 'title' => 'Deuxième article', 'body' => 'Contenu du deuxième article.', 'slug' => 'deuxieme-article'],
        ['id' => 3, 'title' => 'Troisième article', 'body' => 'Contenu du troisième article.', 'slug' => 'troisieme-article'],
    ];

    public function index(): View {
        return view('posts.index', ['posts' => $this->posts]);
    }

    public function create(): View {
        return view('posts.create');
    }

    public function store(Request $request): RedirectResponse {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'body'  => 'required|string',
        ]);

        // En prod : Post::create($validated);
        return redirect()->route('posts.index')
            ->with('success', "Article \"{$validated['title']}\" créé avec succès !");
    }

    public function show(int $id): View {
        $post = collect($this->posts)->firstWhere('id', $id);

        if (!$post) abort(404, 'Article introuvable.');

        return view('posts.show', compact('post'));
    }

    public function edit(int $id): View {
        $post = collect($this->posts)->firstWhere('id', $id);
        if (!$post) abort(404);
        return view('posts.edit', compact('post'));
    }

    public function update(Request $request, int $id): RedirectResponse {
        $request->validate([
            'title' => 'required|string|max:255',
            'body'  => 'required|string',
        ]);
        return redirect()->route('posts.show', $id)->with('success', 'Article mis à jour.');
    }

    public function destroy(int $id): RedirectResponse {
        return redirect()->route('posts.index')->with('success', 'Article supprimé.');
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — ApiPostController
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ApiPostController extends Controller
{
    public function index(Request $request): JsonResponse {
        $query = Post::query();

        // Tri
        $sort = $request->input('sort', 'desc');
        $query->orderBy('created_at', in_array($sort, ['asc', 'desc']) ? $sort : 'desc');

        // Limite
        $limit = min((int) $request->input('limit', 10), 100); // max 100
        $posts = $query->limit($limit)->get();

        return response()->json(['data' => $posts, 'count' => $posts->count()]);
    }

    public function store(Request $request): JsonResponse {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'body'  => 'required|string',
        ]);

        $post = Post::create($validated);

        return response()->json(['data' => $post], 201);
    }

    public function show(int $id): JsonResponse {
        $post = Post::find($id);

        if (!$post) {
            return response()->json(['message' => 'Article introuvable.'], 404);
        }

        return response()->json(['data' => $post]);
    }

    public function destroy(int $id): \Illuminate\Http\Response {
        $post = Post::findOrFail($id);
        $post->delete();
        return response()->noContent(); // 204
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — GenerateSlugCommand
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Console\Commands;

use App\Models\Post;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class GenerateSlugCommand extends Command
{
    protected $signature = 'posts:generate-slugs {--dry-run : Afficher sans modifier}';
    protected $description = 'Génère les slugs manquants pour tous les articles';

    public function handle(): int {
        $posts = Post::whereNull('slug')
            ->orWhere('slug', '')
            ->get();

        if ($posts->isEmpty()) {
            $this->info('Tous les articles ont déjà un slug.');
            return self::SUCCESS;
        }

        $count = 0;
        foreach ($posts as $post) {
            $slug = Str::slug($post->title);

            // Garantir l'unicité
            $exists = Post::where('slug', $slug)->where('id', '!=', $post->id)->exists();
            if ($exists) $slug .= '-' . $post->id;

            if ($this->option('dry-run')) {
                $this->line("[DRY-RUN] Post #{$post->id} : \"{$post->title}\" → \"{$slug}\"");
            } else {
                $post->update(['slug' => $slug]);
                $this->line("Post #{$post->id} → slug = \"{$slug}\"");
            }
            $count++;
        }

        $mode = $this->option('dry-run') ? ' (simulation)' : '';
        $this->info("{$count} slugs générés{$mode}.");
        return self::SUCCESS;
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — config/blog.php
// ────────────────────────────────────────────────────────────────────────────
/*
// config/blog.php
return [
    'name'           => env('BLOG_NAME', 'Mon Blog'),
    'posts_per_page' => (int) env('BLOG_POSTS_PER_PAGE', 15),
    'allow_comments' => (bool) env('BLOG_ALLOW_COMMENTS', true),
    'theme'          => env('BLOG_THEME', 'default'),
    'features'       => ['drafts', 'tags', 'categories'],
];

// app/Providers/AppServiceProvider.php — dans boot()
use Illuminate\Support\ServiceProvider;

public function boot(): void
{
    if (!config('blog.allow_comments')) {
        \Log::warning('Blog comments are disabled via BLOG_ALLOW_COMMENTS.');
    }
}

// Utilisation dans un controller
public function index(): View {
    $posts = Post::published()
        ->paginate(config('blog.posts_per_page'));

    return view('posts.index', compact('posts'));
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — Routes avancées
// ────────────────────────────────────────────────────────────────────────────
/*
// routes/web.php

use App\Http\Controllers\PostController;
use App\Models\Post;
use Illuminate\Support\Facades\Route;

// 1. Route Model Binding sur le slug
Route::get('/posts/{post:slug}', [PostController::class, 'showBySlug'])
    ->name('posts.show-by-slug');

// 2. Posts par catégorie
Route::prefix('categories')->name('categories.')->group(function () {
    Route::get('{category}/posts', [PostController::class, 'byCategory'])
        ->name('posts');
});

// 3. Zone admin protégée
Route::prefix('admin')->name('admin.')->middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/posts', [PostController::class, 'adminIndex'])->name('posts.index');
    Route::delete('/posts/{post}', [PostController::class, 'adminDestroy'])->name('posts.destroy');
});

// 4. Redirection permanente
Route::redirect('/blog', '/posts', 301);

// 5. Fallback 404 custom
Route::fallback(function () {
    return response()->view('errors.404', [], 404);
});

// Resource routes (standard)
Route::resource('posts', PostController::class);
*/
