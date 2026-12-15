<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\JetGridSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class JetGridAdminTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(JetGridSeeder::class);
    }

    public function test_non_admin_user_cannot_access_admin_console(): void
    {
        $buyer = User::query()->where('email', 'procurement@jetgrid.io')->firstOrFail();

        $this->actingAs($buyer)
            ->get(route('admin.products.index'))
            ->assertForbidden();

        $this->actingAs($buyer)
            ->get(route('admin.orders.index'))
            ->assertForbidden();
    }

    public function test_admin_can_create_update_delete_product_and_update_order_status(): void
    {
        $admin = User::query()->where('email', 'commander@jetgrid.io')->firstOrFail();
        $category = Category::query()->where('slug', 'gun')->firstOrFail();

        $this->actingAs($admin)
            ->post(route('admin.products.store'), [
                'category_id' => $category->id,
                'name' => 'HK416A8 Tactical Carbine',
                'sku' => 'JG-GUN-HK416',
                'manufacturer' => 'Heckler & Koch',
                'origin_country' => 'Germany',
                'unit_price' => 3650,
                'stock_quantity' => 24,
                'availability_status' => 'in_stock',
                'clearance_tier' => 'Tier-1 Commercial',
                'summary' => 'Short-stroke piston 5.56mm NATO service carbine.',
                'description' => 'Precision German tactical carbine engineered for harsh maritime and desert environments.',
                'is_featured' => false,
                'specs' => [
                    'Caliber' => '5.56x45mm NATO',
                    'Barrel' => '14.5 in',
                ],
            ])
            ->assertRedirect();

        $product = Product::query()->where('sku', 'JG-GUN-HK416')->firstOrFail();

        $this->actingAs($admin)
            ->patch(route('admin.products.update', $product->id), [
                'category_id' => $category->id,
                'name' => 'HK416A8 Tactical Carbine Mod 2',
                'sku' => 'JG-GUN-HK416',
                'manufacturer' => 'Heckler & Koch',
                'origin_country' => 'Germany',
                'unit_price' => 3790,
                'stock_quantity' => 30,
                'availability_status' => 'in_stock',
                'clearance_tier' => 'Tier-1 Commercial',
                'summary' => 'Updated piston 5.56mm NATO service carbine.',
                'description' => 'Updated precision carbine.',
                'is_featured' => true,
            ])
            ->assertRedirect();

        $this->assertSame('HK416A8 Tactical Carbine Mod 2', $product->fresh()->name);

        $this->actingAs($admin)
            ->delete(route('admin.products.destroy', $product->id))
            ->assertRedirect();

        $this->assertDatabaseMissing('products', ['id' => $product->id]);

        $order = Order::query()->firstOrFail();
        $this->actingAs($admin)
            ->patch(route('admin.orders.update', $order->id), [
                'status' => 'dispatched',
            ])
            ->assertRedirect();

        $this->assertSame('dispatched', $order->fresh()->status);
    }
}
