import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ArrowUpRight, Check, ShoppingCart } from 'lucide-react';
import { AvailabilityBadge } from '@/components/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import type { Product } from '@/types';

export function ProductCard({ product }: { product: Product }) {
    const [adding, setAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);

    const specEntries = Object.entries(product.specs ?? {}).slice(0, 3);

    const handleAddToCart = () => {
        setAdding(true);
        router.post(
            route('cart.store'),
            { product_id: product.id, quantity: 1 },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setJustAdded(true);
                    setTimeout(() => setJustAdded(false), 1800);
                },
                onFinish: () => setAdding(false),
            },
        );
    };

    return (
        <Card className="group flex flex-col overflow-hidden border-border/80 bg-card/85 py-0 transition-all duration-200 hover:border-amber-500/45 hover:shadow-lg hover:shadow-amber-500/5">
            <Link
                href={route('products.show', product.slug)}
                className="relative aspect-video w-full overflow-hidden bg-slate-950"
            >
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {product.category && (
                        <Badge
                            variant="secondary"
                            className="border border-white/10 bg-slate-950/80 text-slate-200 backdrop-blur-sm"
                        >
                            {product.category.name}
                        </Badge>
                    )}
                    <AvailabilityBadge status={product.availability_status} />
                </div>
                <span className="absolute right-3 bottom-2.5 rounded bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-amber-300 backdrop-blur-sm">
                    {product.sku}
                </span>
            </Link>

            <CardHeader className="gap-2 pt-5">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate font-medium text-sky-300/90">
                        {product.manufacturer}
                    </span>
                    <span className="shrink-0">{product.origin_country}</span>
                </div>
                <Link
                    href={route('products.show', product.slug)}
                    className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-amber-400"
                >
                    {product.name}
                </Link>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                    {product.summary}
                </p>
            </CardHeader>

            <CardContent className="flex-1 space-y-3">
                {specEntries.length > 0 && (
                    <div className="grid grid-cols-1 gap-1.5 rounded-lg border border-border/70 bg-background/50 p-3">
                        {specEntries.map(([key, value]) => (
                            <div
                                key={key}
                                className="flex items-center justify-between gap-2 text-xs"
                            >
                                <span className="text-muted-foreground">{key}</span>
                                <span className="truncate font-mono text-slate-200">
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>

            <CardFooter className="flex items-center justify-between gap-3 border-t border-border/70 bg-slate-950/40 px-6 py-4">
                <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Unit Allocation
                    </div>
                    <div className="font-display text-lg font-bold text-amber-400">
                        {formatCurrency(product.unit_price)}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                        <Link href={route('products.show', product.slug)}>
                            Specs
                            <ArrowUpRight className="size-3.5" />
                        </Link>
                    </Button>
                    <Button
                        size="sm"
                        onClick={handleAddToCart}
                        disabled={adding || product.stock_quantity <= 0}
                    >
                        {justAdded ? (
                            <>
                                <Check className="size-3.5" />
                                Added
                            </>
                        ) : (
                            <>
                                <ShoppingCart className="size-3.5" />
                                Acquire
                            </>
                        )}
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}
