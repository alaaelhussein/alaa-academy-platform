<?php
/**
 * Module 04 — Eloquent ORM
 * Exercices pratiques
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — Model + Migration
// ────────────────────────────────────────────────────────────────────────────
/*
Créer le model Product avec sa migration.

Migration products :
- id, name (string), description (text nullable), price (decimal 10,2),
  stock (integer, default 0), is_active (boolean, default true),
  category_id (foreignId → categories, nullOnDelete),
  tags (json nullable), created_at, updated_at, deleted_at (softDeletes)

Model Product :
- $fillable approprié
- $casts : price → decimal:2, is_active → boolean, tags → array
- Accesseur 'formatted_price' : retourne "XX,XX €"
- Scope scopeActive : where is_active = true
- Scope scopeInStock : where stock > 0
- Scope scopeByCategory(int $id)
- Relation category() → belongsTo(Category)
- Relation reviews() → hasMany(Review)
- Méthode isAvailable() : is_active ET stock > 0

TODO : créer la migration et le model
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Relations et Eager Loading
// ────────────────────────────────────────────────────────────────────────────
/*
Étant donné ces models : Order, OrderItem, Product, User

Implémenter les relations suivantes :

User :
- orders() → hasMany(Order)

Order :
- user()  → belongsTo(User)
- items() → hasMany(OrderItem)
- Méthode total() → retourne la somme de (price * quantity) pour chaque item

OrderItem :
- order()   → belongsTo(Order)
- product() → belongsTo(Product)

Product :
- orderItems() → hasMany(OrderItem)
- orders()     → hasManyThrough(Order, OrderItem) — via order_items

Dans OrderController::index() :
- Récupérer les commandes de l'utilisateur connecté
- Avec les items ET le produit de chaque item (eager loading 2 niveaux)
- Paginer à 10
- ⚠️ Ne pas provoquer de N+1 !

TODO : implémenter les relations et le controller
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Factory + Seeder
// ────────────────────────────────────────────────────────────────────────────
/*
Créer ProductFactory avec :
- Données réalistes avec faker
- État active() : is_active = true, stock > 0
- État outOfStock() : stock = 0
- État expensive() : price entre 500 et 5000

Créer DatabaseSeeder qui génère :
- 5 catégories
- 100 products actifs (répartis dans les catégories avec recycle())
- 20 products épuisés
- 10 users
- Pour chaque user : 1 à 3 commandes, chaque commande avec 1 à 5 items

TODO : créer la factory et le seeder
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Observer
// ────────────────────────────────────────────────────────────────────────────
/*
Créer ProductObserver avec :

creating : générer automatiquement un SKU unique
  Format : CAT-{categoryId}-{random 6 chiffres}
  Ex : CAT-3-482910

updating : si is_active passe de true à false et stock > 0 :
  loguer un warning "Product #{id} désactivé avec {stock} unités en stock"

deleting (soft delete) :
  - Mettre is_active = false
  - Log info "Product #{id} soft deleted"

created : si le produit est créé avec stock = 0 :
  - Dispatcher un job RestockAlertJob::dispatch($product)
  (simuler avec Log::info pour l'exercice)

TODO : créer ProductObserver
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Queries avancées
// ────────────────────────────────────────────────────────────────────────────
/*
Écrire les requêtes Eloquent suivantes (dans ProductController ou un service) :

1. Les 5 produits les plus commandés (par nombre total de OrderItems)
   → utiliser withCount ou join

2. Les produits dont le stock est entre 1 et 10 unités
   → utiliser whereBetween

3. Les produits créés ce mois-ci, actifs, avec le nom de leur catégorie
   → utiliser whereMonth, whereYear, with('category')

4. Le chiffre d'affaires total par catégorie
   → utiliser join + selectRaw + groupBy + orderByDesc

5. updateOrCreate : si un produit avec ce nom existe, mettre à jour son prix ;
   sinon le créer avec tous les champs donnés.

TODO : écrire les 5 requêtes
*/
