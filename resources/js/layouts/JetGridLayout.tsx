import { type ReactNode, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    CheckCircle2,
    ChevronDown,
    Crosshair,
    LayoutDashboard,
    LogOut,
    Menu,
    PackageCheck,
    Plane,
    Radar,
    Settings,
    Shield,
    ShoppingCart,
    X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn, formatCurrency } from '@/lib/utils';
import type { SharedProps } from '@/types';

const CATEGORY_ICONS: Record<string, typeof Plane> = {
    airplane: Plane,
    'combat-aircraft': Radar,
    drone: Radar,
    'armored-vehicle': Shield,
    gun: Crosshair,
};

export function JetGridLayout({ children }: { children: ReactNode }) {
    const { auth, cart, flash, categories } = usePage<SharedProps>().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dismissedFlash, setDismissedFlash] = useState<string | null>(null);

    const activeMessage =
        flash.success && flash.success !== dismissedFlash
            ? { type: 'success' as const, text: flash.success }
            : flash.error && flash.error !== dismissedFlash
              ? { type: 'error' as const, text: flash.error }
              : null;

    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="jetgrid-grid-bg min-h-screen flex flex-col bg-background text-foreground">
            {/* Top Tactical Header */}
            <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link
                            href={route('home')}
                            className="flex items-center gap-2.5 group"
                        >
                            <div className="flex size-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                                <Crosshair className="size-5" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-display text-lg font-bold tracking-tight text-foreground leading-none">
                                    JET<span className="text-amber-400">GRID</span>
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                                    Aerospace & Defense
                                </span>
                            </div>
                        </Link>

                        <nav className="hidden lg:flex items-center gap-1">
                            <Link
                                href={route('home')}
                                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                Overview
                            </Link>
                            <Link
                                href={route('catalog.index')}
                                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                All Platforms
                            </Link>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
                                    >
                                        Divisions
                                        <ChevronDown className="size-3.5" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-60">
                                    <DropdownMenuLabel>Tactical Divisions</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {categories.map((cat) => {
                                        const Icon = CATEGORY_ICONS[cat.slug] ?? Plane;
                                        return (
                                            <DropdownMenuItem key={cat.id} asChild>
                                                <Link
                                                    href={route('catalog.index', {
                                                        category: cat.slug,
                                                    })}
                                                    className="flex items-center justify-between"
                                                >
                                                    <span className="flex items-center gap-2">
                                                        <Icon className="size-4 text-amber-400" />
                                                        {cat.name}
                                                    </span>
                                                    <span className="font-mono text-xs text-muted-foreground">
                                                        {cat.products_count ?? 0}
                                                    </span>
                                                </Link>
                                            </DropdownMenuItem>
                                        );
                                    })}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {auth.user && (
                                <Link
                                    href={route('orders.index')}
                                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                >
                                    Orders
                                </Link>
                            )}

                            {auth.user?.is_admin && (
                                <Link
                                    href={route('admin.products.index')}
                                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-amber-300 transition-colors hover:bg-amber-500/10"
                                >
                                    <LayoutDashboard className="size-3.5" />
                                    Command Admin
                                </Link>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Button variant="outline" size="sm" asChild className="relative">
                            <Link href={route('cart.index')}>
                                <ShoppingCart className="size-4 text-amber-400" />
                                <span className="hidden sm:inline">Requisition</span>
                                {cart.count > 0 && (
                                    <Badge
                                        variant="default"
                                        className="ml-0.5 h-5 min-w-5 px-1.5 font-mono text-[11px]"
                                    >
                                        {cart.count}
                                    </Badge>
                                )}
                            </Link>
                        </Button>

                        {auth.user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="secondary" size="sm" className="gap-2">
                                        <span className="hidden sm:inline max-w-32 truncate">
                                            {auth.user.name}
                                        </span>
                                        <span className="sm:hidden">Account</span>
                                        <ChevronDown className="size-3.5 opacity-70" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-60">
                                    <DropdownMenuLabel className="space-y-0.5">
                                        <div className="text-sm font-semibold text-foreground">
                                            {auth.user.name}
                                        </div>
                                        <div className="truncate font-normal text-muted-foreground">
                                            {auth.user.organization || auth.user.email}
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href={route('orders.index')}>
                                            <PackageCheck className="size-4" />
                                            Procurement Orders
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={route('profile.edit')}>
                                            <Settings className="size-4" />
                                            Operator Profile
                                        </Link>
                                    </DropdownMenuItem>
                                    {auth.user.is_admin && (
                                        <>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem asChild>
                                                <Link href={route('admin.products.index')}>
                                                    <LayoutDashboard className="size-4 text-amber-400" />
                                                    Fleet Inventory Admin
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild>
                                                <Link href={route('admin.orders.index')}>
                                                    <Shield className="size-4 text-sky-400" />
                                                    Command Orders Review
                                                </Link>
                                            </DropdownMenuItem>
                                        </>
                                    )}
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={handleLogout}
                                    >
                                        <LogOut className="size-4" />
                                        Sign Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="hidden sm:flex items-center gap-2">
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={route('login')}>Sign In</Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href={route('register')}>Register</Link>
                                </Button>
                            </div>
                        )}

                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Drawer */}
                {mobileMenuOpen && (
                    <div className="border-t border-border bg-card px-4 py-4 lg:hidden space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                            <Link
                                href={route('home')}
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-md bg-background/60 px-3 py-2 text-sm font-medium"
                            >
                                Overview
                            </Link>
                            <Link
                                href={route('catalog.index')}
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-md bg-background/60 px-3 py-2 text-sm font-medium"
                            >
                                All Platforms
                            </Link>
                            {categories.map((cat) => (
                                <Link
                                    key={cat.id}
                                    href={route('catalog.index', { category: cat.slug })}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md bg-background/60 px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                        {!auth.user && (
                            <div className="flex gap-2 pt-2 border-t border-border">
                                <Button variant="outline" className="flex-1" asChild>
                                    <Link href={route('login')}>Sign In</Link>
                                </Button>
                                <Button className="flex-1" asChild>
                                    <Link href={route('register')}>Register</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </header>

            {/* Flash Alert Banner */}
            {activeMessage && (
                <div className="mx-auto mt-4 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div
                        className={cn(
                            'flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm',
                            activeMessage.type === 'success'
                                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                                : 'border-red-500/35 bg-red-500/10 text-red-200',
                        )}
                    >
                        <div className="flex items-center gap-2.5">
                            {activeMessage.type === 'success' ? (
                                <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
                            ) : (
                                <AlertCircle className="size-4 shrink-0 text-red-400" />
                            )}
                            <span>{activeMessage.text}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setDismissedFlash(activeMessage.text)}
                            className="opacity-70 hover:opacity-100 cursor-pointer"
                            aria-label="Dismiss notification"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="mt-16 border-t border-border/80 bg-slate-950/80">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-10 md:grid-cols-4">
                        <div className="space-y-3 md:col-span-2">
                            <div className="flex items-center gap-2.5">
                                <div className="flex size-8 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/10 text-amber-400">
                                    <Crosshair className="size-4" />
                                </div>
                                <span className="font-display text-lg font-bold tracking-tight">
                                    JET<span className="text-amber-400">GRID</span>
                                </span>
                            </div>
                            <p className="max-w-md text-sm text-muted-foreground">
                                Global aerospace, combat aviation, unmanned aerial systems,
                                armored ground mobility, and precision small-arms procurement exchange.
                            </p>
                            {cart.count > 0 && (
                                <p className="font-mono text-xs text-amber-300">
                                    Active Requisition: {cart.count} unit(s) —{' '}
                                    {formatCurrency(cart.total)}
                                </p>
                            )}
                        </div>

                        <div className="space-y-3">
                            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Divisions
                            </h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                {categories.map((cat) => (
                                    <li key={cat.id}>
                                        <Link
                                            href={route('catalog.index', { category: cat.slug })}
                                            className="hover:text-amber-400 transition-colors"
                                        >
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Command Portal
                            </h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>
                                    <Link
                                        href={route('catalog.index')}
                                        className="hover:text-amber-400 transition-colors"
                                    >
                                        Browse Full Catalog
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={route('cart.index')}
                                        className="hover:text-amber-400 transition-colors"
                                    >
                                        Requisition Cart
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={auth.user ? route('orders.index') : route('login')}
                                        className="hover:text-amber-400 transition-colors"
                                    >
                                        {auth.user ? 'Order Tracking' : 'Buyer Sign In'}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
                        <span>© {new Date().getFullYear()} JetGrid Aerospace & Defense Exchange.</span>
                        <span className="font-mono">
                            XAMPP MySQL · Laravel Inertia · React 19 · TypeScript · shadcn/ui
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
