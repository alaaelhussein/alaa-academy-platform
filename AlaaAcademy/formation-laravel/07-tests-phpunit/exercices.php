<?php
/**
 * Module 07 — Tests & PHPUnit
 * Exercices pratiques
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — Tests unitaires avec dataProvider
// ────────────────────────────────────────────────────────────────────────────
/*
Créer tests/Unit/Services/PricingServiceTest.php

Tester la classe PricingService avec les méthodes suivantes :

applyDiscount(float $price, int $discountPercent): float
- Applique un pourcentage de réduction
- Lance InvalidArgumentException si discount < 0 ou > 100

calculateTax(float $price, string $country): float
- FR : TVA 20%
- DE : TVA 19%
- GB : TVA 0% (post-Brexit)
- Autres : TVA 10%

formatPrice(float $price, string $currency = 'EUR'): string
- EUR : "XX,XX €"
- USD : "$XX.XX"
- GBP : "£XX.XX"

Tests à écrire :
1. test_apply_discount_reduces_price_correctly [dataProvider avec 4 cas]
2. test_apply_discount_throws_on_invalid_percentage [dataProvider avec 3 cas invalides]
3. test_calculate_tax_by_country [dataProvider : FR, DE, GB, US]
4. test_format_price_for_different_currencies [dataProvider : EUR, USD, GBP]

TODO : créer tests/Unit/Services/PricingServiceTest.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Tests de feature pour API
// ────────────────────────────────────────────────────────────────────────────
/*
Créer tests/Feature/Api/ProductTest.php

Tests à écrire (utiliser RefreshDatabase) :

1. test_guest_can_list_products
   - Pas besoin d'auth
   - Retourne 200 avec structure JSON correcte

2. test_products_are_filtered_by_status
   - Créer 3 available, 2 out_of_stock
   - GET /api/v1/products?status=out_of_stock → 2 résultats

3. test_authenticated_user_can_create_product
   - actingAs admin
   - POST avec données valides → 201 + assertDatabaseHas

4. test_product_creation_fails_for_regular_user
   - actingAs user sans permission
   - POST → 403

5. test_product_creation_validates_required_fields
   - actingAs admin
   - POST sans title → 422 avec errors['name']

6. test_product_update_uses_patch_semantics
   - Envoyer seulement 'stock' → seulement le stock est mis à jour
   - Les autres champs restent inchangés

7. test_soft_deleted_products_not_in_list
   - Créer + soft delete un produit
   - GET /api/v1/products → ne contient pas l'id supprimé

8. test_response_includes_related_data_when_eager_loaded
   - GET /api/v1/products?include=category
   - La réponse contient 'category' dans chaque produit

TODO : créer tests/Feature/Api/ProductTest.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Mocking Mail + Queue
// ────────────────────────────────────────────────────────────────────────────
/*
Créer tests/Feature/OrderTest.php

Scénario : quand un utilisateur passe une commande (POST /api/v1/orders) :
1. Une commande est créée en BDD
2. Un job ProcessOrderJob est dispatché sur la queue 'orders'
3. Un email OrderConfirmationMail est envoyé à l'utilisateur
4. Un email LowStockAlertMail est envoyé à l'admin si stock < 5 après commande

Tests :
1. test_order_is_created_in_database
2. test_process_order_job_is_dispatched_to_correct_queue
3. test_confirmation_email_is_sent_to_user
4. test_low_stock_alert_sent_to_admin_when_stock_below_5
5. test_no_low_stock_alert_when_stock_is_sufficient
6. test_order_creation_fails_when_product_out_of_stock (assertDatabaseMissing)

TODO : créer tests/Feature/OrderTest.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Tests avec HTTP fake
// ────────────────────────────────────────────────────────────────────────────
/*
Créer tests/Unit/Services/GeoLocationServiceTest.php

La classe GeoLocationService utilise Http::get('api.ipgeolocation.io/...') pour
récupérer le pays d'une IP.

getCountry(string $ip): string
- Retourne le code pays (ex: 'FR') si succès
- Retourne 'UNKNOWN' si l'API répond 404 ou erreur réseau
- Lance GeoLocationException si status >= 500

Tests avec Http::fake() :
1. test_returns_country_code_on_success
   Http::fake(['api.ipgeolocation.io/*' => Http::response(['country_code2' => 'FR'], 200)])
   → getCountry('1.2.3.4') === 'FR'

2. test_returns_unknown_on_404
   → getCountry('0.0.0.0') === 'UNKNOWN'

3. test_throws_exception_on_server_error
   → expectException(GeoLocationException::class)

4. test_no_real_http_requests_are_made
   Http::fake() sans réponse configurée → Http::assertNothingSent() si la méthode
   est appelée avec une IP en cache

TODO : créer tests/Unit/Services/GeoLocationServiceTest.php
*/


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Tests avec Pest
// ────────────────────────────────────────────────────────────────────────────
/*
Réécrire les tests de ProductTest (exercice 2) en style Pest.

Exigences :
- Utiliser beforeEach() pour créer un $this->admin et $this->user
- Utiliser it('description') au lieu de public function test_()
- Utiliser les datasets Pest pour les tests de filtres (plusieurs statuts)
- Utiliser expect()->toBe(), ->toHaveCount(), ->toMatchArray()

Bonus : utiliser arch() pour vérifier l'architecture :
- arch('Controllers extend base controller')
    ->expect('App\Http\Controllers')
    ->toExtend('App\Http\Controllers\Controller')
- arch('Models use HasFactory')
    ->expect('App\Models')
    ->toUseTrait('Illuminate\Database\Eloquent\Factories\HasFactory')

TODO : créer tests/Feature/Api/ProductPestTest.php
*/
