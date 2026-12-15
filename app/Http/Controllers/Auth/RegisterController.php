<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\CartService;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class RegisterController extends Controller
{
    public function __construct(protected CartService $cartService) {}

    /**
     * Show the registration page.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle a new buyer registration and preserve any guest cart items.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email'],
            'organization' => ['required', 'string', 'max:160'],
            'clearance_level' => ['nullable', 'string', 'max:60'],
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        $previousSessionId = $request->session()->getId();

        $user = User::query()->create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'organization' => $validated['organization'],
            'clearance_level' => $validated['clearance_level'] ?: 'Tier-1 Commercial',
            'is_admin' => false,
            'password' => Hash::make($validated['password']),
        ]);

        event(new Registered($user));

        Auth::login($user);

        $this->cartService->mergeSessionCartToUser($previousSessionId, $user);

        return redirect()->route('catalog.index')->with('success', 'Welcome to JetGrid Procurement Exchange.');
    }
}
