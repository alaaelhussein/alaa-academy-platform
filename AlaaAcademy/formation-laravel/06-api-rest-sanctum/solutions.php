<?php
/**
 * Module 06 — API REST & Sanctum
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — ProductResource enrichi
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Gate;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array {
        $stock = $this->stock;
        $status = match(true) {
            $stock === 0        => 'out_of_stock',
            $stock <= 10        => 'low_stock',
            default             => 'available',
        };

        return [
            'id'      => $this->id,
            'name'    => $this->name,
            'price'   => number_format((float) $this->price, 2),
            'stock'   => $stock,
            'status'  => $status,
            'created_at' => $this->created_at->toIso8601String(),

            // Conditionnel selon header Accept-Language
            'formatted_price' => $this->when(
                str_contains($request->header('Accept-Language', ''), 'fr'),
                fn() => number_format((float) $this->price, 2, ',', ' ') . ' €'
            ),

            // Relations eager-loadées seulement
            'category'      => new CategoryResource($this->whenLoaded('category')),
            'reviews_count' => $this->when(
                $this->relationLoaded('reviews'),
                fn() => $this->reviews->count()
            ),
            'review_score'  => $this->when(
                $this->relationLoaded('reviews'),
                fn() => $this->reviews->avg('score') ? round($this->reviews->avg('score'), 1) : null
            ),

            // Admin uniquement
            'cost_price'  => $this->when(Gate::allows('manage-products'), $this->cost_price),
            'supplier_id' => $this->when(Gate::allows('manage-products'), $this->supplier_id),
        ];
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — UpdateProductRequest
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool {
        $product = $this->route('product');
        return $this->user()->can('update', $product);
    }

    public function rules(): array {
        $productId = $this->route('product')->id;

        return [
            'name'        => "sometimes|string|max:255|unique:products,name,{$productId}",
            'price'       => 'sometimes|numeric|min:0.01',
            'stock'       => 'sometimes|integer|min:0',
            'category_id' => 'sometimes|nullable|exists:categories,id',
            'tags'        => 'sometimes|array',
            'tags.*'      => 'string|max:50',
            'is_active'   => 'sometimes|boolean',
        ];
    }

    public function withValidator(Validator $validator): void {
        $validator->after(function (Validator $v) {
            $product = $this->route('product');

            // Prix < coût → erreur
            if ($this->has('price') && $product->cost_price && $this->price < $product->cost_price) {
                $v->errors()->add('price', "Le prix ({$this->price}) ne peut pas être inférieur au coût ({$product->cost_price}).");
            }

            // Stock à 0 sans désactiver → warning
            if (isset($this->stock) && $this->stock === 0 && !isset($this->is_active)) {
                session()->flash('warning', "Le produit est maintenant en rupture de stock mais reste actif.");
            }
        });
    }

    protected function failedValidation(Validator $validator): void {
        throw new HttpResponseException(
            response()->json([
                'message' => 'Données invalides.',
                'errors'  => $validator->errors(),
            ], 422)
        );
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — ProductController::index() avec filtres
// ────────────────────────────────────────────────────────────────────────────
/*
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request) {
        $query = Product::with(['category'])
            ->withCount('reviews');

        // Filtre status
        if ($request->status) {
            $query->when($request->status === 'out_of_stock', fn($q) => $q->where('stock', 0))
                  ->when($request->status === 'low_stock',    fn($q) => $q->whereBetween('stock', [1, 10]))
                  ->when($request->status === 'available',    fn($q) => $q->where('stock', '>', 10));
        }

        // Autres filtres
        $query->when($request->category_id, fn($q) => $q->where('category_id', $request->category_id))
              ->when($request->min_price,   fn($q) => $q->where('price', '>=', $request->min_price))
              ->when($request->max_price,   fn($q) => $q->where('price', '<=', $request->max_price))
              ->when($request->search,      fn($q) => $q->where(function ($q2) use ($request) {
                  $q2->where('name', 'like', "%{$request->search}%")
                     ->orWhere('description', 'like', "%{$request->search}%");
              }));

        // Filtre tags (doit avoir TOUS les tags)
        if ($request->has('tags')) {
            foreach ($request->tags as $tag) {
                $query->whereJsonContains('tags', $tag);
            }
        }

        // Tri
        match($request->sort) {
            'price_asc'  => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            'name_asc'   => $query->orderBy('name'),
            default      => $query->latest(),
        };

        // Pagination
        if ($request->boolean('all') && $request->user()?->isAdmin()) {
            $products = $query->limit(1000)->get();
            return ProductResource::collection($products);
        }

        if ($request->has('page')) {
            $products = $query->paginate($request->per_page ?? 20);
        } else {
            $products = $query->cursorPaginate($request->per_page ?? 20);
        }

        return ProductResource::collection($products);
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — Gestion d'erreurs bootstrap/app.php
// ────────────────────────────────────────────────────────────────────────────
/*
// bootstrap/app.php
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Http\Request;

->withExceptions(function (Exceptions $exceptions) {

    $exceptions->render(function (\Illuminate\Database\Eloquent\ModelNotFoundException $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json([
                'message'    => 'Ressource introuvable.',
                'model_type' => class_basename($e->getModel()),
                'model_id'   => $e->getIds(),
            ], 404);
        }
    });

    $exceptions->render(function (\Illuminate\Database\QueryException $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json([
                'message' => 'Erreur de base de données.',
                'detail'  => app()->isLocal() ? $e->getMessage() : null,
            ], 500);
        }
    });

    $exceptions->render(function (\Illuminate\Auth\AuthenticationException $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json(['message' => 'Non authentifié.'], 401);
        }
    });

    $exceptions->render(function (\Illuminate\Auth\Access\AuthorizationException $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json([
                'message' => $e->getMessage() ?: 'Accès refusé.',
            ], 403);
        }
    });

    $exceptions->render(function (\Illuminate\Validation\ValidationException $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json([
                'message'     => 'Données invalides.',
                'errors'      => $e->errors(),
                'error_count' => collect($e->errors())->flatten()->count(),
            ], 422);
        }
    });

    $exceptions->render(function (\Illuminate\Http\Exceptions\ThrottleRequestsException $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json([
                'message'    => 'Trop de requêtes.',
                'retry_after' => $e->getHeaders()['Retry-After'] ?? 60,
            ], 429);
        }
    });
})
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — Versioning + ProductResourceV2
// ────────────────────────────────────────────────────────────────────────────
/*
// routes/api.php
Route::prefix('v1')->name('api.v1.')->group(base_path('routes/api_v1.php'));
Route::prefix('v2')->name('api.v2.')->group(base_path('routes/api_v2.php'));

// routes/api_v1.php
use App\Http\Controllers\Api\ProductController;
Route::apiResource('products', ProductController::class);

// routes/api_v2.php
Route::apiResource('products', ProductController::class);
Route::get('products/{product}/related', [ProductController::class, 'related'])->name('products.related');

// app/Http/Resources/ProductResourceV2.php
namespace App\Http\Resources;

use Illuminate\Http\Request;

class ProductResourceV2 extends ProductResource
{
    public function toArray(Request $request): array {
        $data = parent::toArray($request);

        $data['discount_price'] = $this->stock > 50
            ? round((float) $this->price * 0.9, 2)
            : (float) $this->price;

        $data['related_url'] = url("/api/v2/products/{$this->id}/related");

        return $data;
    }
}

// Dans ProductController — utiliser la resource selon la version
private function resource($product, Request $request) {
    return $request->routeIs('api.v2.*')
        ? new ProductResourceV2($product)
        : new ProductResource($product);
}

public function related(Product $product) {
    $related = Product::where('category_id', $product->category_id)
        ->where('id', '!=', $product->id)
        ->active()
        ->inStock()
        ->limit(5)
        ->get();

    return ProductResourceV2::collection($related);
}
*/
