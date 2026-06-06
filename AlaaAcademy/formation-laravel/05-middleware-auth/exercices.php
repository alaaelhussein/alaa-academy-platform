<?php
/**
 * Module 05 — Middleware & Auth
 * Exercices pratiques
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — Middleware RateLimiter custom
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un middleware ApiRateLimiter qui :
- Autorise 60 requêtes par minute par IP pour les guests
- Autorise 300 requêtes par minute par user_id pour les authentifiés
- Retourne JSON 429 si dépassé : {"message": "Trop de requêtes.", "retry_after": N}
- Ajoute les headers : X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset
- Utilise le Cache Laravel pour stocker les compteurs

Astuce : utiliser Cache::increment() et Cache::has()

TODO : créer app/Http/Middleware/ApiRateLimiter.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Policy complète avec before()
// ────────────────────────────────────────────────────────────────────────────
/*
Créer CommentPolicy avec les règles suivantes :

before($user) :
- Les admins peuvent tout faire → retourner true

viewAny(?$user) :
- Tout le monde peut lister les commentaires → true

create($user) :
- L'utilisateur doit avoir le role 'user', 'author', 'editor', ou 'admin'

update($user, Comment $comment) :
- L'auteur du commentaire uniquement
- Et seulement si le commentaire a moins de 15 minutes (created_at)

delete($user, Comment $comment) :
- L'auteur du commentaire
- OU l'auteur de l'article associé
- OU un editor/admin

restore($user, Comment $comment) :
- Admin seulement

TODO : créer app/Policies/CommentPolicy.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Sanctum avec abilities
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un AuthController API complet avec Sanctum.

register(Request $request) :
- Valider : name, email (unique), password (min 8, confirmed), role (optionnel, défaut 'user')
- Créer l'user
- Abilities selon rôle :
  - user : ['comments:read', 'comments:write']
  - author : ['articles:read', 'articles:write', 'comments:read', 'comments:write']
  - editor : ['articles:read', 'articles:write', 'articles:publish', 'comments:*']
- Retourner token + user (201)

login(Request $request) :
- Valider credentials
- Si échec : 401 avec message + nombre de tentatives restantes (3 max avec RateLimiter)
- Si succès : supprimer les anciens tokens du même device_name, créer nouveau token
- Retourner token + user + abilities

logout(Request $request) :
- Révoquer seulement le token courant

me(Request $request) :
- Retourner user avec ses abilities (tokenCan pour chaque)

TODO : créer app/Http/Controllers/Api/AuthController.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Middleware avec logging
// ────────────────────────────────────────────────────────────────────────────
/*
Créer LogApiRequests middleware qui :
- S'exécute après la réponse (response middleware)
- Log chaque requête API avec :
  - method, url, status_code, duration_ms, user_id (ou 'guest')
  - Format : "API {METHOD} {URL} → {STATUS} ({Xms}) [{user}]"
- Si status >= 500 : log::error
- Si status >= 400 : log::warning
- Sinon : log::info
- Ajoute le header X-Request-Id (UUID) à chaque réponse

TODO : créer app/Http/Middleware/LogApiRequests.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Gates et vérifications complexes
// ────────────────────────────────────────────────────────────────────────────
/*
Dans AppServiceProvider::boot(), définir les Gates suivantes :

1. 'publish-article' :
   - L'user doit être author ou editor
   - L'article doit lui appartenir (si author) ou toujours (si editor)
   - Retourner un objet Response avec message explicite si refusé

2. 'manage-users' :
   - Admin seulement
   - Utiliser Gate::define avec Response::allow() / Response::deny()

3. 'view-analytics' :
   - Editor ou Admin
   - Gate doit fonctionner même sans user connecté (invité → refusé)

Utiliser ces gates dans les routes :
- Route::get('/analytics', ...)->can('view-analytics')
- Route::middleware('can:manage-users')->group(...)

TODO : définir les Gates dans AppServiceProvider
*/
