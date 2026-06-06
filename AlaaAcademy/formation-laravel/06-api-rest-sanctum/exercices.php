<?php
/**
 * Module 06 — API REST & Sanctum
 * Exercices pratiques
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — API Resource enrichi
// ────────────────────────────────────────────────────────────────────────────
/*
Créer ProductResource avec les règles suivantes :

Champs toujours présents :
- id, name, price (formaté "XX.XX"), stock, status ('available'|'low_stock'|'out_of_stock')
- created_at (ISO 8601)

Champs conditionnels :
- formatted_price : inclus uniquement si la requête a le header Accept-Language: fr
- category : inclus uniquement si la relation 'category' est eager-loadée
- reviews_count : inclus si la relation 'reviews' est chargée (count)
- review_score : moyenne des reviews si reviews chargées, null sinon

Champs admin uniquement :
- cost_price, supplier_id : inclus si l'utilisateur a la gate 'manage-products'

Status calculé :
- 'out_of_stock' si stock = 0
- 'low_stock' si stock entre 1 et 10
- 'available' sinon

TODO : créer app/Http/Resources/ProductResource.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Form Request avec règles conditionnelles
// ────────────────────────────────────────────────────────────────────────────
/*
Créer UpdateProductRequest avec :

authorize() :
- L'utilisateur doit avoir la policy 'update' sur le product
- (utiliser $this->route('product') pour récupérer le product)

rules() :
- Toutes les règles en 'sometimes' (PATCH : seulement les champs envoyés)
- name : sometimes|string|max:255|unique:products,name,{productId}
- price : sometimes|numeric|min:0.01
- stock : sometimes|integer|min:0
- category_id : sometimes|exists:categories,id
- tags : sometimes|array
- tags.* : string|max:50
- is_active : sometimes|boolean

Règles conditionnelles (withValidator) :
- Si price est envoyé ET < cost_price existant → ajouter erreur personnalisée
- Si stock passe à 0 ET is_active n'est pas envoyé à false → ajouter warning dans la session

TODO : créer app/Http/Requests/UpdateProductRequest.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Pagination et filtres avancés
// ────────────────────────────────────────────────────────────────────────────
/*
Dans ProductController::index(), implémenter :

Filtres disponibles :
- ?status=available|low_stock|out_of_stock
- ?category_id=N
- ?min_price=X&max_price=Y
- ?search=mot (recherche dans name + description)
- ?tags[]=php&tags[]=laravel (produits ayant TOUS ces tags)
- ?sort=price_asc|price_desc|newest|name_asc

Pagination :
- Défaut : cursorPaginate(20)
- Si ?page= est dans l'URL : paginate() classique
- Si ?all=1 ET l'user est admin : get() sans pagination (max 1000)

La réponse doit inclure dans les méta :
- Les filtres actifs appliqués
- Le nombre total (si pagination classique)
- Les URLs pour chaque status (available, low_stock, out_of_stock) avec le count

TODO : implémenter ProductController::index()
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Gestion d'erreurs personnalisée
// ────────────────────────────────────────────────────────────────────────────
/*
Dans bootstrap/app.php, ajouter la gestion pour :

1. ModelNotFoundException → JSON 404 avec model_type et model_id
2. QueryException → JSON 500 si en production (sans détails), avec SQL si en local
3. AuthenticationException → JSON 401 si Accept: application/json
4. AuthorizationException → JSON 403 avec le message de la policy (Response::deny())
5. ValidationException → JSON 422 avec errors reformatés :
   { "message": "...", "errors": { "field": ["message1"] }, "error_count": N }
6. ThrottleRequestsException → JSON 429 avec retry_after

Pour les routes non-API (web), ne pas intercepter → laisser le comportement par défaut.

TODO : configurer bootstrap/app.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Versioning avec transformation
// ────────────────────────────────────────────────────────────────────────────
/*
Implémenter le versioning de l'API :

routes/api_v1.php :
- GET /products → liste avec les champs v1 (sans cost_price)
- POST /products → création

routes/api_v2.php :
- GET /products → liste avec les champs v2 (ajoute discount_price calculé)
- Nouveau endpoint : GET /products/{id}/related (produits similaires par catégorie)

Créer ProductResourceV2 qui étend ProductResource :
- Ajoute 'discount_price' : price * 0.9 si stock > 50, sinon price
- Ajoute 'related_url' : url('/api/v2/products/' . $this->id . '/related')

Le versioning doit être détectable dans les resources :
- $request->routeIs('api.v2.*') → utiliser ProductResourceV2

TODO : créer routes/api_v1.php, routes/api_v2.php, ProductResourceV2
*/
