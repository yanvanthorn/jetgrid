<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display the fleet & inventory management table.
     */
    public function index(): Response
    {
        $products = Product::query()
            ->with('category')
            ->latest()
            ->paginate(12);

        $categories = Category::query()->orderBy('sort_order')->get();

        $stats = [
            'totalProducts' => Product::query()->count(),
            'totalStock' => (int) Product::query()->sum('stock_quantity'),
            'pendingOrders' => Order::query()->where('status', 'pending_review')->count(),
            'totalOrdersValue' => (float) Order::query()->sum('total_amount'),
        ];

        return Inertia::render('Admin/Products', [
            'products' => $products,
            'categories' => $categories,
            'stats' => $stats,
        ]);
    }

    /**
     * Store a newly created defense/aerospace product.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateProduct($request);
        $category = Category::query()->findOrFail($validated['category_id']);

        $slug = Str::slug($validated['name']);
        if (Product::query()->where('slug', $slug)->exists()) {
            $slug .= '-'.strtolower(Str::random(4));
        }

        Product::query()->create([
            ...$validated,
            'slug' => $slug,
            'image_url' => ! empty($validated['image_url']) ? $validated['image_url'] : $category->image_url,
            'specs' => $this->normalizeSpecs($validated['specs'] ?? []),
        ]);

        return back()->with('success', "{$validated['name']} added to JetGrid catalog.");
    }

    /**
     * Update an existing defense/aerospace product.
     */
    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $this->validateProduct($request, $product);
        $category = Category::query()->findOrFail($validated['category_id']);

        $product->update([
            ...$validated,
            'image_url' => ! empty($validated['image_url']) ? $validated['image_url'] : $category->image_url,
            'specs' => $this->normalizeSpecs($validated['specs'] ?? []),
        ]);

        return back()->with('success', "{$product->name} updated.");
    }

    /**
     * Remove a product from the catalog.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $name = $product->name;
        $product->delete();

        return back()->with('success', "{$name} removed from JetGrid catalog.");
    }

    /**
     * Validate product creation and update payloads.
     *
     * @return array<string, mixed>
     */
    protected function validateProduct(Request $request, ?Product $product = null): array
    {
        return $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:160'],
            'sku' => [
                'required',
                'string',
                'max:64',
                Rule::unique('products', 'sku')->ignore($product?->id),
            ],
            'manufacturer' => ['required', 'string', 'max:120'],
            'origin_country' => ['required', 'string', 'max:80'],
            'unit_price' => ['required', 'numeric', 'min:1'],
            'stock_quantity' => ['required', 'integer', 'min:0'],
            'availability_status' => ['required', Rule::in(['in_stock', 'made_to_order', 'restricted'])],
            'clearance_tier' => ['required', 'string', 'max:60'],
            'summary' => ['required', 'string', 'max:240'],
            'description' => ['required', 'string', 'max:4000'],
            'image_url' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['boolean'],
            'specs' => ['nullable', 'array'],
        ]);
    }

    /**
     * Filter out empty specification keys or values.
     *
     * @param  array<string, mixed>  $specs
     * @return array<string, string>
     */
    protected function normalizeSpecs(array $specs): array
    {
        $clean = [];

        foreach ($specs as $key => $value) {
            $trimmedKey = trim((string) $key);
            $trimmedVal = trim((string) $value);
            if ($trimmedKey !== '' && $trimmedVal !== '') {
                $clean[$trimmedKey] = $trimmedVal;
            }
        }

        return $clean;
    }
}
