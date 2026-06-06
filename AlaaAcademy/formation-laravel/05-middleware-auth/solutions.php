<?php
/**
 * Module 05 — Middleware & Auth
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — ApiRateLimiter middleware
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Symfony\Component\HttpFoundation\Response;

class ApiRateLimiter
{
    public function handle(Request $request, Closure $next): Response {
        $key   = $request->user()
            ? 'rate_limit:user:' . $request->user()->id
            : 'rate_limit:ip:' . $request->ip();

        $limit = $request->user() ? 300 : 60;
        $ttl   = 60; // secondes

        // Initialiser le compteur si absent
        if (!Cache::has($key)) {
            Cache::put($key, 0, $ttl);
        }

        $current = Cache::increment($key);
        $remaining = max(0, $limit - $current);
        $reset = now()->addSeconds(Cache::getStore()->getPrefix() ? $ttl : $ttl)->timestamp;

        // Headers rate limit
        $headers = [
            'X-RateLimit-Limit'     => $limit,
            'X-RateLimit-Remaining' => $remaining,
            'X-RateLimit-Reset'     => $reset,
        ];

        if ($current > $limit) {
            return response()->json([
                'message'     => 'Trop de requêtes.',
                'retry_after' => $ttl,
            ], 429, array_merge($headers, ['Retry-After' => $ttl]));
        }

        $response = $next($request);

        foreach ($headers as $name => $value) {
            $response->header($name, $value);
        }

        return $response;
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — CommentPolicy
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Policies;

use App\Models\Comment;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class CommentPolicy
{
    public function before(User $user): ?bool {
        return $user->isAdmin() ? true : null;
    }

    public function viewAny(?User $user): bool { return true; }

    public function create(User $user): bool {
        return $user->hasRole('user', 'author', 'editor', 'admin');
    }

    public function update(User $user, Comment $comment): bool {
        if ($user->id !== $comment->user_id) return false;
        return $comment->created_at->gt(now()->subMinutes(15));
    }

    public function delete(User $user, Comment $comment): bool {
        return $user->id === $comment->user_id
            || $user->id === $comment->article?->author_id
            || $user->hasRole('editor', 'admin');
    }

    public function restore(User $user, Comment $comment): bool {
        return $user->isAdmin();
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — AuthController avec Sanctum
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

class AuthController extends Controller
{
    private function abilitiesForRole(string $role): array {
        return match($role) {
            'editor' => ['articles:read', 'articles:write', 'articles:publish', 'comments:*'],
            'author' => ['articles:read', 'articles:write', 'comments:read', 'comments:write'],
            default  => ['comments:read', 'comments:write'],
        };
    }

    public function register(Request $request): JsonResponse {
        $data = $request->validate([
            'name'                  => 'required|string|max:255',
            'email'                 => 'required|email|unique:users',
            'password'              => 'required|min:8|confirmed',
            'role'                  => 'in:user,author,editor',
        ]);

        $role     = $data['role'] ?? 'user';
        $user     = User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
            'password' => bcrypt($data['password']),
            'role'     => $role,
        ]);

        $abilities = $this->abilitiesForRole($role);
        $token     = $user->createToken('api-token', $abilities);

        return response()->json([
            'token'      => $token->plainTextToken,
            'token_type' => 'Bearer',
            'user'       => ['id' => $user->id, 'name' => $user->name, 'role' => $user->role],
        ], 201);
    }

    public function login(Request $request): JsonResponse {
        $credentials = $request->validate([
            'email'       => 'required|email',
            'password'    => 'required',
            'device_name' => 'sometimes|string',
        ]);

        $limiterKey = 'login:' . $request->ip();

        if (RateLimiter::tooManyAttempts($limiterKey, 3)) {
            $seconds = RateLimiter::availableIn($limiterKey);
            return response()->json([
                'message'    => 'Trop de tentatives. Réessayez dans ' . $seconds . ' secondes.',
                'retry_after' => $seconds,
            ], 429);
        }

        if (!auth()->attempt(['email' => $credentials['email'], 'password' => $credentials['password']])) {
            RateLimiter::hit($limiterKey, 300); // bloquer 5 minutes
            return response()->json(['message' => 'Identifiants incorrects.'], 401);
        }

        RateLimiter::clear($limiterKey);
        $user = auth()->user();

        // Supprimer les anciens tokens du même device
        $deviceName = $credentials['device_name'] ?? 'api-token';
        $user->tokens()->where('name', $deviceName)->delete();

        $abilities = $this->abilitiesForRole($user->role);
        $token     = $user->createToken($deviceName, $abilities);

        return response()->json([
            'token'      => $token->plainTextToken,
            'token_type' => 'Bearer',
            'user'       => ['id' => $user->id, 'name' => $user->name, 'role' => $user->role],
            'abilities'  => $abilities,
        ]);
    }

    public function logout(Request $request): JsonResponse {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnecté.']);
    }

    public function me(Request $request): JsonResponse {
        $user      = $request->user();
        $abilities = $this->abilitiesForRole($user->role);

        return response()->json([
            'data' => [
                'id'        => $user->id,
                'name'      => $user->name,
                'email'     => $user->email,
                'role'      => $user->role,
                'can'       => array_fill_keys($abilities, true),
            ],
        ]);
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — LogApiRequests middleware
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class LogApiRequests
{
    public function handle(Request $request, Closure $next): Response {
        $requestId = (string) Str::uuid();
        $start     = microtime(true);

        $response = $next($request);

        $duration = round((microtime(true) - $start) * 1000, 2);
        $status   = $response->getStatusCode();
        $user     = $request->user() ? "user:{$request->user()->id}" : 'guest';
        $message  = "API {$request->method()} {$request->path()} → {$status} ({$duration}ms) [{$user}]";

        match(true) {
            $status >= 500 => \Log::error($message, ['request_id' => $requestId]),
            $status >= 400 => \Log::warning($message, ['request_id' => $requestId]),
            default        => \Log::info($message, ['request_id' => $requestId]),
        };

        $response->header('X-Request-Id', $requestId);

        return $response;
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — Gates complexes
// ────────────────────────────────────────────────────────────────────────────
/*
// app/Providers/AppServiceProvider.php — dans boot()
use Illuminate\Auth\Access\Response;
use Illuminate\Support\Facades\Gate;

Gate::define('publish-article', function (User $user, Article $article) {
    if ($user->hasRole('editor')) {
        return Response::allow();
    }
    if ($user->hasRole('author') && $user->id === $article->author_id) {
        return Response::allow();
    }
    return Response::deny('Vous ne pouvez pas publier cet article.');
});

Gate::define('manage-users', function (User $user) {
    return $user->isAdmin()
        ? Response::allow()
        : Response::deny('Seuls les administrateurs peuvent gérer les utilisateurs.');
});

Gate::define('view-analytics', function (?User $user) {
    if (!$user) return Response::deny('Authentification requise.');
    return $user->hasRole('editor', 'admin')
        ? Response::allow()
        : Response::deny('Accès réservé aux éditeurs et administrateurs.');
});

// routes/web.php / routes/api.php
Route::get('/analytics', [AnalyticsController::class, 'index'])->can('view-analytics');

Route::middleware('can:manage-users')->prefix('admin')->group(function () {
    Route::apiResource('users', AdminUserController::class);
});
*/
