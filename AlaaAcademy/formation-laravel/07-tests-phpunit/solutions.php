<?php
/**
 * Module 07 — Tests & PHPUnit
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — PricingServiceTest avec dataProvider
// ────────────────────────────────────────────────────────────────────────────
/*
namespace Tests\Unit\Services;

use App\Services\PricingService;
use PHPUnit\Framework\TestCase;

class PricingServiceTest extends TestCase
{
    private PricingService $service;

    protected function setUp(): void {
        parent::setUp();
        $this->service = new PricingService();
    }

    /** @dataProvider discountProvider */
    public function test_apply_discount_reduces_price_correctly(
        float $price, int $discount, float $expected
    ): void {
        $this->assertSame($expected, $this->service->applyDiscount($price, $discount));
    }

    public static function discountProvider(): array {
        return [
            '0% discount'   => [100.0, 0,   100.0],
            '10% discount'  => [100.0, 10,  90.0],
            '25% discount'  => [200.0, 25,  150.0],
            '100% discount' => [100.0, 100, 0.0],
        ];
    }

    /** @dataProvider invalidDiscountProvider */
    public function test_apply_discount_throws_on_invalid_percentage(int $discount): void {
        $this->expectException(\InvalidArgumentException::class);
        $this->service->applyDiscount(100.0, $discount);
    }

    public static function invalidDiscountProvider(): array {
        return [
            'negative'      => [-1],
            'over 100'      => [101],
            'way over 100'  => [200],
        ];
    }

    /** @dataProvider taxProvider */
    public function test_calculate_tax_by_country(
        float $price, string $country, float $expected
    ): void {
        $this->assertSame($expected, $this->service->calculateTax($price, $country));
    }

    public static function taxProvider(): array {
        return [
            'France 20%'  => [100.0, 'FR', 20.0],
            'Germany 19%' => [100.0, 'DE', 19.0],
            'UK 0%'       => [100.0, 'GB', 0.0],
            'Other 10%'   => [100.0, 'US', 10.0],
        ];
    }

    /** @dataProvider currencyProvider */
    public function test_format_price_for_different_currencies(
        float $price, string $currency, string $expected
    ): void {
        $this->assertSame($expected, $this->service->formatPrice($price, $currency));
    }

    public static function currencyProvider(): array {
        return [
            'EUR' => [99.99, 'EUR', '99,99 €'],
            'USD' => [99.99, 'USD', '$99.99'],
            'GBP' => [99.99, 'GBP', '£99.99'],
        ];
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — ProductTest (Feature)
// ────────────────────────────────────────────────────────────────────────────
/*
namespace Tests\Feature\Api;

use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_list_products(): void {
        Product::factory()->active()->count(5)->create();

        $this->getJson('/api/v1/products')
            ->assertOk()
            ->assertJsonStructure(['data' => [['id', 'name', 'price', 'stock', 'status']]]);
    }

    public function test_products_are_filtered_by_status(): void {
        Product::factory()->count(3)->create(['stock' => 20]);   // available
        Product::factory()->count(2)->create(['stock' => 0]);    // out_of_stock

        $this->getJson('/api/v1/products?status=out_of_stock')
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_authenticated_user_can_create_product(): void {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)->postJson('/api/v1/products', [
            'name'  => 'Super Produit',
            'price' => 29.99,
            'stock' => 100,
        ])->assertCreated();

        $this->assertDatabaseHas('products', ['name' => 'Super Produit']);
    }

    public function test_product_creation_fails_for_regular_user(): void {
        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user)->postJson('/api/v1/products', [
            'name' => 'Produit', 'price' => 10, 'stock' => 1,
        ])->assertForbidden();
    }

    public function test_product_creation_validates_required_fields(): void {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)->postJson('/api/v1/products', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'price']);
    }

    public function test_product_update_uses_patch_semantics(): void {
        $admin   = User::factory()->create(['role' => 'admin']);
        $product = Product::factory()->create([
            'name' => 'Original Name', 'price' => 100.0, 'stock' => 50,
        ]);

        $this->actingAs($admin)->patchJson("/api/v1/products/{$product->id}", [
            'stock' => 30,
        ])->assertOk();

        $this->assertDatabaseHas('products', [
            'id'    => $product->id,
            'name'  => 'Original Name', // inchangé
            'price' => 100.0,           // inchangé
            'stock' => 30,              // mis à jour
        ]);
    }

    public function test_soft_deleted_products_not_in_list(): void {
        $product = Product::factory()->create();
        $product->delete();

        $this->getJson('/api/v1/products')
            ->assertOk()
            ->assertJsonMissing(['id' => $product->id]);
    }

    public function test_response_includes_related_data_when_eager_loaded(): void {
        Product::factory()->count(3)->create();

        $this->getJson('/api/v1/products?include=category')
            ->assertOk()
            ->assertJsonStructure(['data' => [['id', 'name', 'category']]]);
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — OrderTest avec Mail + Queue fakes
// ────────────────────────────────────────────────────────────────────────────
/*
namespace Tests\Feature;

use App\Jobs\ProcessOrderJob;
use App\Mail\LowStockAlertMail;
use App\Mail\OrderConfirmationMail;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class OrderTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private User $admin;
    private Product $product;

    protected function setUp(): void {
        parent::setUp();
        $this->user    = User::factory()->create(['role' => 'user']);
        $this->admin   = User::factory()->create(['role' => 'admin', 'email' => 'admin@test.com']);
        $this->product = Product::factory()->create(['stock' => 10, 'price' => 49.99]);
    }

    public function test_order_is_created_in_database(): void {
        Mail::fake(); Queue::fake();

        $this->actingAs($this->user)->postJson('/api/v1/orders', [
            'items' => [['product_id' => $this->product->id, 'quantity' => 2]],
        ])->assertCreated();

        $this->assertDatabaseHas('orders', ['user_id' => $this->user->id]);
    }

    public function test_process_order_job_is_dispatched_to_correct_queue(): void {
        Mail::fake(); Queue::fake();

        $this->actingAs($this->user)->postJson('/api/v1/orders', [
            'items' => [['product_id' => $this->product->id, 'quantity' => 1]],
        ])->assertCreated();

        Queue::assertPushedOn('orders', ProcessOrderJob::class);
    }

    public function test_confirmation_email_is_sent_to_user(): void {
        Mail::fake(); Queue::fake();

        $this->actingAs($this->user)->postJson('/api/v1/orders', [
            'items' => [['product_id' => $this->product->id, 'quantity' => 1]],
        ]);

        Mail::assertSent(OrderConfirmationMail::class, fn($mail) => $mail->hasTo($this->user->email));
    }

    public function test_low_stock_alert_sent_to_admin_when_stock_below_5(): void {
        Mail::fake(); Queue::fake();
        $this->product->update(['stock' => 5]); // stock = 5, commande de 2 → reste 3

        $this->actingAs($this->user)->postJson('/api/v1/orders', [
            'items' => [['product_id' => $this->product->id, 'quantity' => 2]],
        ]);

        Mail::assertSent(LowStockAlertMail::class, fn($mail) => $mail->hasTo($this->admin->email));
    }

    public function test_no_low_stock_alert_when_stock_is_sufficient(): void {
        Mail::fake(); Queue::fake();
        $this->product->update(['stock' => 100]);

        $this->actingAs($this->user)->postJson('/api/v1/orders', [
            'items' => [['product_id' => $this->product->id, 'quantity' => 1]],
        ]);

        Mail::assertNotSent(LowStockAlertMail::class);
    }

    public function test_order_creation_fails_when_product_out_of_stock(): void {
        Mail::fake(); Queue::fake();
        $this->product->update(['stock' => 0]);

        $this->actingAs($this->user)->postJson('/api/v1/orders', [
            'items' => [['product_id' => $this->product->id, 'quantity' => 1]],
        ])->assertUnprocessable();

        $this->assertDatabaseMissing('orders', ['user_id' => $this->user->id]);
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — GeoLocationServiceTest avec Http::fake()
// ────────────────────────────────────────────────────────────────────────────
/*
namespace Tests\Unit\Services;

use App\Exceptions\GeoLocationException;
use App\Services\GeoLocationService;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class GeoLocationServiceTest extends TestCase
{
    public function test_returns_country_code_on_success(): void {
        Http::fake([
            'api.ipgeolocation.io/*' => Http::response(['country_code2' => 'FR'], 200),
        ]);

        $service = new GeoLocationService();
        $this->assertSame('FR', $service->getCountry('1.2.3.4'));
    }

    public function test_returns_unknown_on_404(): void {
        Http::fake([
            'api.ipgeolocation.io/*' => Http::response([], 404),
        ]);

        $service = new GeoLocationService();
        $this->assertSame('UNKNOWN', $service->getCountry('0.0.0.0'));
    }

    public function test_throws_exception_on_server_error(): void {
        Http::fake([
            'api.ipgeolocation.io/*' => Http::response(['error' => 'Server Error'], 500),
        ]);

        $this->expectException(GeoLocationException::class);
        (new GeoLocationService())->getCountry('1.2.3.4');
    }

    public function test_no_real_http_requests_are_made_when_cached(): void {
        Http::fake(); // intercepte tout, lance si appelé sans stub

        $service = new GeoLocationService();
        // Pré-remplir le cache
        cache()->put('geo:1.2.3.4', 'FR', 3600);

        $result = $service->getCountry('1.2.3.4');

        Http::assertNothingSent(); // aucune vraie requête HTTP
        $this->assertSame('FR', $result);
    }
}
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — ProductPestTest (style Pest)
// ────────────────────────────────────────────────────────────────────────────
/*
// tests/Feature/Api/ProductPestTest.php
use App\Models\Product;
use App\Models\User;

uses(\Illuminate\Foundation\Testing\RefreshDatabase::class);

beforeEach(function () {
    $this->admin = User::factory()->create(['role' => 'admin']);
    $this->user  = User::factory()->create(['role' => 'user']);
});

it('allows guests to list products', function () {
    Product::factory()->count(5)->create();

    $this->getJson('/api/v1/products')
        ->assertOk()
        ->assertJsonCount(5, 'data');
});

it('filters products by status', function (string $status, int $count) {
    Product::factory()->count(3)->create(['stock' => 20]);  // available
    Product::factory()->count(2)->create(['stock' => 0]);   // out_of_stock

    $this->getJson("/api/v1/products?status={$status}")
        ->assertOk()
        ->assertJsonCount($count, 'data');

})->with([
    'available products'    => ['available', 3],
    'out of stock products' => ['out_of_stock', 2],
]);

it('allows admin to create a product', function () {
    $this->actingAs($this->admin)
        ->postJson('/api/v1/products', ['name' => 'New Product', 'price' => 29.99, 'stock' => 10])
        ->assertCreated();

    expect(Product::count())->toBe(1);
    expect(Product::first()->name)->toBe('New Product');
});

it('forbids regular users from creating products', function () {
    $this->actingAs($this->user)
        ->postJson('/api/v1/products', ['name' => 'Hacked', 'price' => 1])
        ->assertForbidden();

    expect(Product::count())->toBe(0);
});

// Architecture tests
arch('controllers extend base controller')
    ->expect('App\Http\Controllers')
    ->toExtend('App\Http\Controllers\Controller');

arch('models use HasFactory')
    ->expect('App\Models')
    ->toUseTrait('Illuminate\Database\Eloquent\Factories\HasFactory');
*/
