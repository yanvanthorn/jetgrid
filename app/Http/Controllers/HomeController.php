<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the JetGrid aerospace and defense storefront landing page.
     */
    public function index(): Response
    {
        $categories = Category::query()
            ->withCount('products')
            ->orderBy('sort_order')
            ->get();

        $featuredProducts = Product::query()
            ->with('category')
            ->where('is_featured', true)
            ->orderByDesc('updated_at')
            ->take(6)
            ->get();

        $totalUnits = (int) Product::query()->sum('stock_quantity');
        $totalCatalogValue = (float) Product::query()->sum('unit_price');

        return Inertia::render('Home', [
            'categories' => $categories,
            'featuredProducts' => $featuredProducts,
            'metrics' => [
                'platformsCount' => Product::query()->count(),
                'categoriesCount' => $categories->count(),
                'readyUnits' => $totalUnits,
                'fleetValuation' => $totalCatalogValue,
            ],
        ]);
    }
}
