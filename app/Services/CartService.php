<?php

namespace App\Services;

use App\Models\CartItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;

class CartService
{
    /**
     * Retrieve all cart items with loaded products and categories for the current requester.
     *
     * @return Collection<int, CartItem>
     */
    public function items(Request $request): Collection
    {
        $user = $request->user();

        if ($user !== null) {
            return CartItem::query()
                ->with(['product.category'])
                ->where('user_id', $user->id)
                ->orderBy('created_at')
                ->get();
        }

        $sessionId = $request->session()->getId();

        return CartItem::query()
            ->with(['product.category'])
            ->where('session_id', $sessionId)
            ->orderBy('created_at')
            ->get();
    }

    /**
     * Compute summary count and total dollar value for the current cart.
     *
     * @return array{count: int, total: float}
     */
    public function summary(Request $request): array
    {
        $items = $this->items($request);

        $count = (int) $items->sum('quantity');
        $total = (float) $items->sum(
            fn (CartItem $item): float => (float) ($item->product?->unit_price ?? 0) * $item->quantity
        );

        return [
            'count' => $count,
            'total' => $total,
        ];
    }

    /**
     * Add or increment a product in the current user's or guest's cart.
     */
    public function add(Request $request, Product $product, int $quantity = 1): CartItem
    {
        $ownerFilter = $this->ownerAttributes($request);

        /** @var CartItem|null $existing */
        $existing = CartItem::query()
            ->where($ownerFilter)
            ->where('product_id', $product->id)
            ->first();

        if ($existing !== null) {
            $newQuantity = $existing->quantity + $quantity;
            if ($product->stock_quantity > 0) {
                $newQuantity = min($newQuantity, $product->stock_quantity);
            }
            $existing->update(['quantity' => $newQuantity]);

            return $existing;
        }

        $cappedQuantity = $product->stock_quantity > 0
            ? min($quantity, $product->stock_quantity)
            : $quantity;

        return CartItem::query()->create([
            ...$ownerFilter,
            'product_id' => $product->id,
            'quantity' => max(1, $cappedQuantity),
        ]);
    }

    /**
     * Merge any guest session cart items into the authenticated user's cart after login or registration.
     */
    public function mergeSessionCartToUser(string $previousSessionId, User $user): void
    {
        $guestItems = CartItem::query()
            ->with('product')
            ->where('session_id', $previousSessionId)
            ->get();

        foreach ($guestItems as $guestItem) {
            /** @var CartItem|null $userItem */
            $userItem = CartItem::query()
                ->where('user_id', $user->id)
                ->where('product_id', $guestItem->product_id)
                ->first();

            if ($userItem !== null) {
                $maxStock = $guestItem->product?->stock_quantity ?? 0;
                $mergedQty = $userItem->quantity + $guestItem->quantity;
                if ($maxStock > 0) {
                    $mergedQty = min($mergedQty, $maxStock);
                }
                $userItem->update(['quantity' => $mergedQty]);
                $guestItem->delete();
            } else {
                $guestItem->update([
                    'user_id' => $user->id,
                    'session_id' => null,
                ]);
            }
        }
    }

    /**
     * Check whether the given cart item belongs to the current requester.
     */
    public function ownsCartItem(Request $request, CartItem $cartItem): bool
    {
        $user = $request->user();

        if ($user !== null) {
            return $cartItem->user_id === $user->id;
        }

        return $cartItem->session_id === $request->session()->getId();
    }

    /**
     * Clear all cart items for the current requester.
     */
    public function clear(Request $request): void
    {
        CartItem::query()->where($this->ownerAttributes($request))->delete();
    }

    /**
     * Build the ownership filter attributes for queries and inserts.
     *
     * @return array<string, int|string>
     */
    protected function ownerAttributes(Request $request): array
    {
        $user = $request->user();

        if ($user !== null) {
            return ['user_id' => $user->id];
        }

        return ['session_id' => $request->session()->getId()];
    }
}
