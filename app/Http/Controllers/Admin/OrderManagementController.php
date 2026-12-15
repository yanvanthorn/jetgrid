<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class OrderManagementController extends Controller
{
    /**
     * Display all customer procurement orders for command review.
     */
    public function index(): Response
    {
        $orders = Order::query()
            ->with(['user', 'items'])
            ->withCount('items')
            ->latest()
            ->paginate(12);

        return Inertia::render('Admin/Orders', [
            'orders' => $orders,
        ]);
    }

    /**
     * Transition a procurement order's fulfillment status.
     */
    public function update(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'status' => [
                'required',
                Rule::in(['pending_review', 'approved', 'in_production', 'dispatched', 'delivered', 'cancelled']),
            ],
        ]);

        $order->update(['status' => $validated['status']]);

        return back()->with('success', "Order {$order->order_number} marked as {$validated['status']}.");
    }
}
