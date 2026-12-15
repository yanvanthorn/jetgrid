<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = Str::title(fake()->unique()->words(3, true));

        return [
            'category_id' => Category::factory(),
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(100, 999),
            'sku' => 'JG-'.strtoupper(Str::random(6)),
            'manufacturer' => fake()->company(),
            'origin_country' => fake()->country(),
            'unit_price' => fake()->randomFloat(2, 1500, 95000000),
            'stock_quantity' => fake()->numberBetween(1, 25),
            'availability_status' => fake()->randomElement(['in_stock', 'made_to_order']),
            'clearance_tier' => 'Tier-2 Licensed',
            'summary' => fake()->sentence(12),
            'description' => fake()->paragraphs(2, true),
            'image_url' => '/images/catalog/combat-aircraft.jpg',
            'is_featured' => false,
            'specs' => [
                'Speed' => 'Mach 1.8',
                'Range' => '2,200 km',
                'Payload' => '8,100 kg',
            ],
        ];
    }
}
