<?php

namespace Tests\Feature;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\JetGridSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class JetGridProcurementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(JetGridSeeder::class);
    }

    public function test_authenticated_buyer_can_add_update_and_checkout_order(): void
    {
        $buyer = User::query()->where('email', 'procurement@jetgrid.io')->firstOrFail();
        $drone = Product::query()->where('slug', 'bayraktar-tb2-ucav')->firstOrFail();
        $initialStock = $drone->stock_quantity;

        $this->actingAs($buyer)
            ->post(route('cart.store'), [
                'product_id' => $drone->id,
                'quantity' => 2,
            ])
            ->assertRedirect();

        $cartItem = CartItem::query()
            ->where('user_id', $buyer->id)
            ->where('product_id', $drone->id)
            ->firstOrFail();

        $this->assertSame(2, $cartItem->quantity);

        $this->actingAs($buyer)
            ->patch(route('cart.update', $cartItem->id), [
                'quantity' => 3,
            ])
            ->assertRedirect();

        $this->assertSame(3, $cartItem->fresh()->quantity);

        $orderResponse = $this->actingAs($buyer)
            ->post(route('orders.store'), [
                'organization_name' => 'Vanguard Defense Logistics',
                'contact_name' => 'Marcus Thorne',
                'contact_email' => 'procurement@jetgrid.io',
                'clearance_reference' => 'EUC-TEST-9901',
                'shipping_destination' => 'Hangar 7, Nevada',
                'payment_method' => 'Wire Escrow / Defense LC',
                'notes' => 'Expedite telemetry check',
            ]);

        $order = Order::query()->where('clearance_reference', 'EUC-TEST-9901')->firstOrFail();

        $orderResponse->assertRedirect(route('orders.show', $order->order_number));
        $this->assertSame((float) ($drone->unit_price * 3), (float) $order->total_amount);
        $this->assertSame($initialStock - 3, $drone->fresh()->stock_quantity);
        $this->assertSame(0, CartItem::query()->where('user_id', $buyer->id)->count());
    }

    public function test_guest_cart_items_merge_upon_login(): void
    {
        $rifle = Product::query()->where('slug', 'sig-mcx-spear-68')->firstOrFail();
        $buyer = User::query()->where('email', 'procurement@jetgrid.io')->firstOrFail();

        $cartResponse = $this->post(route('cart.store'), [
            'product_id' => $rifle->id,
            'quantity' => 2,
        ]);
        $cartResponse->assertRedirect();

        $sessionId = CartItem::query()
            ->where('product_id', $rifle->id)
            ->value('session_id');

        $this->assertNotNull($sessionId);

        $this->withCookie(config('session.cookie'), $sessionId)
            ->post(route('login'), [
                'email' => $buyer->email,
                'password' => 'password',
            ])
            ->assertRedirect(route('catalog.index'));

        $this->assertDatabaseHas('cart_items', [
            'user_id' => $buyer->id,
            'product_id' => $rifle->id,
            'quantity' => 2,
        ]);
    }

    public function test_login_handles_non_bcrypt_stored_password_gracefully(): void
    {
        $user = User::factory()->create([
            'email' => 'legacy@jetgrid.io',
        ]);

        DB::table('users')
            ->where('id', $user->id)
            ->update(['password' => 'plaintext-not-bcrypt']);

        $this->post(route('login'), [
            'email' => 'legacy@jetgrid.io',
            'password' => 'plaintext-not-bcrypt',
        ])->assertSessionHasErrors('email');
    }
}
