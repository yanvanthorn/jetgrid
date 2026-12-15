<?php

namespace Database\Factories;

use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'order_number' => 'JG-ORD-'.strtoupper(Str::random(8)),
            'user_id' => User::factory(),
            'organization_name' => fake()->company(),
            'contact_name' => fake()->name(),
            'contact_email' => fake()->safeEmail(),
            'clearance_reference' => 'CLR-'.fake()->numerify('2026-####'),
            'shipping_destination' => fake()->address(),
            'payment_method' => 'Wire Escrow / Defense LC',
            'notes' => null,
            'status' => 'pending_review',
            'total_amount' => fake()->randomFloat(2, 5000, 120000000),
        ];
    }
}
