<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function __construct(protected CartService $cartService) {}

    /**
     * Display the authenticated buyer's procurement order history.
     */
    public function index(Request $request): Response
    {
        $orders = Order::query()
            ->with('items')
            ->withCount('items')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->paginate(10);

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Show the procurement checkout form.
     */
    public function create(Request $request): Response|RedirectResponse
    {
        $items = $this->cartService->items($request);

        if ($items->isEmpty()) {
            return redirect()
                ->route('catalog.index')
                ->with('error', 'Your requisition cart is empty. Select a platform first.');
        }

        return Inertia::render('Checkout/Index', [
            'items' => $items,
            'summary' => $this->cartService->summary($request),
        ]);
    }

    /**
     * Validate and submit a procurement order in a database transaction.
     */
    public function store(Request $request): RedirectResponse
    {
        $items = $this->cartService->items($request);

        if ($items->isEmpty()) {
            return redirect()
                ->route('cart.index')
                ->with('error', 'Cannot submit an empty requisition.');
        }

        $validated = $request->validate([
            'organization_name' => ['required', 'string', 'max:160'],
            'contact_name' => ['required', 'string', 'max:120'],
            'contact_email' => ['required', 'email', 'max:160'],
            'clearance_reference' => ['required', 'string', 'max:120'],
            'shipping_destination' => ['required', 'string', 'max:1000'],
            'payment_method' => ['required', 'string', 'max:80'],
            'notes' => ['nullable', 'string', 'max:1500'],
        ]);

        foreach ($items as $item) {
            if ($item->product === null) {
                return back()->with('error', 'One of the selected platforms is no longer available.');
            }
            if ($item->product->stock_quantity < $item->quantity) {
                return back()->with(
                    'error',
                    "Insufficient stock for {$item->product->name}. Available: {$item->product->stock_quantity}."
                );
            }
        }

        $order = DB::transaction(function () use ($request, $items, $validated): Order {
            $totalAmount = 0.0;

            foreach ($items as $item) {
                $totalAmount += (float) $item->product->unit_price * $item->quantity;
            }

            $order = Order::query()->create([
                'order_number' => 'JG-ORD-'.strtoupper(Str::random(6)),
                'user_id' => $request->user()->id,
                'organization_name' => $validated['organization_name'],
                'contact_name' => $validated['contact_name'],
                'contact_email' => $validated['contact_email'],
                'clearance_reference' => $validated['clearance_reference'],
                'shipping_destination' => $validated['shipping_destination'],
                'payment_method' => $validated['payment_method'],
                'notes' => $validated['notes'] ?? null,
                'status' => 'pending_review',
                'total_amount' => $totalAmount,
            ]);

            foreach ($items as $item) {
                $product = $item->product;
                $subtotal = (float) $product->unit_price * $item->quantity;

                OrderItem::query()->create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_sku' => $product->sku,
                    'category_name' => $product->category?->name ?? 'Platform',
                    'unit_price' => $product->unit_price,
                    'quantity' => $item->quantity,
                    'subtotal' => $subtotal,
                ]);

                $product->decrement('stock_quantity', $item->quantity);
            }

            $this->cartService->clear($request);

            return $order;
        });

        return redirect()
            ->route('orders.show', $order->order_number)
            ->with('success', "Procurement requisition {$order->order_number} submitted for clearance review.");
    }

    /**
     * Show detailed status and manifest for a single procurement order.
     */
    public function show(Request $request, Order $order): Response
    {
        $user = $request->user();

        if (! $user->is_admin && $order->user_id !== $user->id) {
            abort(403);
        }

        $order->load(['items.product', 'user']);

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }
}
