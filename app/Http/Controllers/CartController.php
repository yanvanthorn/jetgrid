<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(protected CartService $cartService) {}

    /**
     * Display the active requisition cart.
     */
    public function index(Request $request): Response
    {
        return Inertia::render('Cart/Index', [
            'items' => $this->cartService->items($request),
            'summary' => $this->cartService->summary($request),
        ]);
    }

    /**
     * Add a product to the requisition cart.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'integer', 'exists:products,id'],
            'quantity' => ['nullable', 'integer', 'min:1', 'max:500'],
        ]);

        $product = Product::query()->findOrFail($validated['product_id']);
        $quantity = (int) ($validated['quantity'] ?? 1);

        if ($product->stock_quantity <= 0) {
            return back()->with('error', "{$product->name} currently has zero ready-stock units available.");
        }

        $this->cartService->add($request, $product, $quantity);

        return back()->with('success', "{$product->name} added to your requisition cart.");
    }

    /**
     * Update quantity for an existing requisition cart item.
     */
    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        if (! $this->cartService->ownsCartItem($request, $cartItem)) {
            abort(403);
        }

        $cartItem->load('product');

        $maxStock = max(1, (int) ($cartItem->product?->stock_quantity ?? 500));

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', "max:{$maxStock}"],
        ]);

        $cartItem->update([
            'quantity' => $validated['quantity'],
        ]);

        return back()->with('success', 'Requisition quantity updated.');
    }

    /**
     * Remove a single item from the requisition cart.
     */
    public function destroy(Request $request, CartItem $cartItem): RedirectResponse
    {
        if (! $this->cartService->ownsCartItem($request, $cartItem)) {
            abort(403);
        }

        $cartItem->delete();

        return back()->with('success', 'Platform removed from requisition cart.');
    }

    /**
     * Clear all items from the requisition cart.
     */
    public function clear(Request $request): RedirectResponse
    {
        $this->cartService->clear($request);

        return back()->with('success', 'Requisition cart cleared.');
    }
}
