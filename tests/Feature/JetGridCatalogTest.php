<?php

namespace Tests\Feature;

use Database\Seeders\JetGridSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class JetGridCatalogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(JetGridSeeder::class);
    }

    public function test_home_renders_all_five_divisions_and_featured_platforms(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('categories', 5)
                ->has('featuredProducts', 6)
                ->where('metrics.platformsCount', 25)
            );
    }

    public function test_catalog_filters_by_category_and_search(): void
    {
        $this->get(route('catalog.index', ['category' => 'combat-aircraft']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Catalog/Index')
                ->where('filters.category', 'combat-aircraft')
                ->has('products.data', 5)
            );

        $this->get(route('catalog.index', ['search' => 'Barrett']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Catalog/Index')
                ->has('products.data', 1)
                ->where('products.data.0.sku', 'JG-GUN-M82A1')
            );
    }

    public function test_product_detail_page_renders_specs_and_related_platforms(): void
    {
        $this->get(route('products.show', 'f-35a-lightning-ii'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Catalog/Show')
                ->where('product.sku', 'JG-CMB-F35A')
                ->has('relatedProducts', 3)
            );
    }
}
