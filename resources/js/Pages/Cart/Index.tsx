import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingCart,
    Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { CartItem } from '@/types';

interface CartIndexProps {
    items: CartItem[];
    summary: {
        count: number;
        total: number;
    };
}

export default function CartIndex({ items, summary }: CartIndexProps) {
    const updateQuantity = (item: CartItem, nextQty: number) => {
        if (nextQty < 1) {
            return;
        }
        router.patch(
            route('cart.update', item.id),
            { quantity: nextQty },
            { preserveScroll: true },
        );
    };

    const removeItem = (item: CartItem) => {
        router.delete(route('cart.destroy', item.id), {
            preserveScroll: true,
        });
    };

    const clearCart = () => {
        router.delete(route('cart.clear'), {
            preserveScroll: true,
        });
    };

    return (
        <JetGridLayout>
            <Head title="Requisition Cart" />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-6">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                            Active Manifest
                        </span>
                        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
                            Requisition Cart
                        </h1>
                    </div>
                    {items.length > 0 && (
                        <Button variant="outline" size="sm" onClick={clearCart}>
                            <Trash2 className="size-4 text-destructive" />
                            Clear Manifest
                        </Button>
                    )}
                </div>

                {items.length === 0 ? (
                    <Card className="border-dashed py-14 text-center">
                        <CardContent className="flex flex-col items-center gap-4">
                            <div className="flex size-14 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                                <ShoppingCart className="size-6" />
                            </div>
                            <div className="space-y-1">
                                <h2 className="font-display text-xl font-semibold">
                                    Your requisition manifest is empty
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Explore airplanes, combat jets, drones, armored vehicles, and firearms to build an order.
                                </p>
                            </div>
                            <Button asChild>
                                <Link href={route('catalog.index')}>
                                    Browse JetGrid Catalog
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-8 lg:grid-cols-12">
                        <div className="space-y-4 lg:col-span-8">
                            {items.map((item) => (
                                <Card
                                    key={item.id}
                                    className="overflow-hidden border-border/80 bg-card/85 py-0"
                                >
                                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                                        <Link
                                            href={route('products.show', item.product.slug)}
                                            className="aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-slate-950 sm:w-44"
                                        >
                                            <img
                                                src={item.product.image_url}
                                                alt={item.product.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </Link>

                                        <div className="flex-1 space-y-1.5">
                                            <div className="flex flex-wrap items-center gap-2">
                                                {item.product.category && (
                                                    <Badge variant="secondary">
                                                        {item.product.category.name}
                                                    </Badge>
                                                )}
                                                <span className="font-mono text-xs text-muted-foreground">
                                                    {item.product.sku}
                                                </span>
                                            </div>
                                            <Link
                                                href={route('products.show', item.product.slug)}
                                                className="font-display text-lg font-semibold hover:text-amber-400 transition-colors"
                                            >
                                                {item.product.name}
                                            </Link>
                                            <div className="text-sm text-muted-foreground">
                                                Unit Price:{' '}
                                                <span className="font-mono text-slate-200">
                                                    {formatCurrency(item.product.unit_price)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                                            <div className="font-display text-lg font-bold text-amber-400">
                                                {formatCurrency(
                                                    item.product.unit_price * item.quantity,
                                                )}
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="outline"
                                                    className="size-8"
                                                    disabled={item.quantity <= 1}
                                                    onClick={() =>
                                                        updateQuantity(item, item.quantity - 1)
                                                    }
                                                >
                                                    <Minus className="size-3.5" />
                                                </Button>
                                                <span className="w-8 text-center font-mono text-sm">
                                                    {item.quantity}
                                                </span>
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="outline"
                                                    className="size-8"
                                                    disabled={
                                                        item.quantity >= item.product.stock_quantity
                                                    }
                                                    onClick={() =>
                                                        updateQuantity(item, item.quantity + 1)
                                                    }
                                                >
                                                    <Plus className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="ghost"
                                                    className="size-8 text-destructive hover:text-destructive"
                                                    onClick={() => removeItem(item)}
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-4">
                            <Card className="sticky top-24 border-amber-500/30 bg-card/90">
                                <CardHeader>
                                    <CardTitle className="font-display text-xl">
                                        Allocation Summary
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Total Units</span>
                                        <span className="font-mono font-semibold">
                                            {summary.count}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">
                                            Compliance &amp; Escrow
                                        </span>
                                        <span className="font-mono text-emerald-400">
                                            Included
                                        </span>
                                    </div>
                                    <Separator />
                                    <div className="flex items-baseline justify-between">
                                        <span className="font-medium">Estimated Total</span>
                                        <span className="font-display text-2xl font-bold text-amber-400">
                                            {formatCurrency(summary.total)}
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2 rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 text-xs text-slate-300">
                                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sky-400" />
                                        <span>
                                            Final dispatch requires authenticated buyer clearance
                                            reference on the next step.
                                        </span>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex-col gap-2">
                                    <Button size="lg" className="w-full" asChild>
                                        <Link href={route('checkout.index')}>
                                            Proceed to Procurement Checkout
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                    <Button variant="ghost" className="w-full" asChild>
                                        <Link href={route('catalog.index')}>
                                            Continue Browsing Catalog
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>
                    </div>
                )}
            </section>
        </JetGridLayout>
    );
}
