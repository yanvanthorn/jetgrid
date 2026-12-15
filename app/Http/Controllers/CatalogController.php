<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    /**
     * Display the filterable catalog of airplanes, combat aircraft, drones, armored vehicles, and guns.
     */
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));
        $categorySlug = trim((string) $request->string('category'));
        $availability = trim((string) $request->string('availability'));
        $sort = trim((string) $request->string('sort', 'featured'));

        $query = Product::query()->with('category');

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                $builder->where('name', 'like', "%{$search}%")
                    ->orWhere('manufacturer', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('summary', 'like', "%{$search}%");
            });
        }

        if ($categorySlug !== '' && $categorySlug !== 'all') {
            $query->whereHas('category', function ($builder) use ($categorySlug): void {
                $builder->where('slug', $categorySlug);
            });
        }

        if ($availability !== '' && $availability !== 'all') {
            $query->where('availability_status', $availability);
        }

        match ($sort) {
            'price_asc' => $query->orderBy('unit_price'),
            'price_desc' => $query->orderByDesc('unit_price'),
            'name_asc' => $query->orderBy('name'),
            'newest' => $query->orderByDesc('created_at'),
            default => $query->orderByDesc('is_featured')->orderBy('category_id')->orderBy('name'),
        };

        $products = $query->paginate(9)->withQueryString();
        $categories = Category::query()->withCount('products')->orderBy('sort_order')->get();

        return Inertia::render('Catalog/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'category' => $categorySlug ?: 'all',
                'availability' => $availability ?: 'all',
                'sort' => $sort,
            ],
        ]);
    }

    /**
     * Display the technical specification sheet and procurement view for a single platform.
     */
    public function show(Product $product): Response
    {
        $product->load('category');

        $relatedProducts = Product::query()
            ->with('category')
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->take(3)
            ->get();

        return Inertia::render('Catalog/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }
}
