import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Building2,
    Check,
    Globe,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingCart,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { AvailabilityBadge } from '@/components/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { Product } from '@/types';

interface CatalogShowProps {
    product: Product;
    relatedProducts: Product[];
}

export default function CatalogShow({
    product,
    relatedProducts,
}: CatalogShowProps) {
    const [quantity, setQuantity] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [added, setAdded] = useState(false);

    const maxQty = Math.max(1, product.stock_quantity);

    const handleAddToCart = () => {
        setSubmitting(true);
        router.post(
            route('cart.store'),
            { product_id: product.id, quantity },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setAdded(true);
                    setTimeout(() => setAdded(false), 2000);
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const specEntries = Object.entries(product.specs ?? {});

    return (
        <JetGridLayout>
            <Head title={product.name} />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <Link
                        href={route('catalog.index')}
                        className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Catalog
                    </Link>
                    {product.category && (
                        <>
                            <span>/</span>
                            <Link
                                href={route('catalog.index', {
                                    category: product.category.slug,
                                })}
                                className="hover:text-amber-400 transition-colors"
                            >
                                {product.category.name}
                            </Link>
                        </>
                    )}
                    <span>/</span>
                    <span className="font-mono text-xs text-slate-300">{product.sku}</span>
                </div>

                {/* Main Split Dossier */}
                <div className="grid gap-8 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-7">
                        <div className="relative overflow-hidden rounded-2xl border border-border bg-slate-950 shadow-xl">
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="aspect-video w-full object-cover"
                            />
                            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                {product.category && (
                                    <Badge variant="secondary" className="bg-slate-950/85">
                                        {product.category.name}
                                    </Badge>
                                )}
                                <AvailabilityBadge status={product.availability_status} />
                            </div>
                        </div>

                        {/* Technical Telemetry Table */}
                        <Card className="border-border/80 bg-card/85">
                            <CardHeader>
                                <CardTitle className="font-display text-xl">
                                    Technical Telemetry &amp; Specifications
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {specEntries.length > 0 ? (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {specEntries.map(([key, value]) => (
                                            <div
                                                key={key}
                                                className="rounded-lg border border-border/70 bg-background/50 p-3.5"
                                            >
                                                <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                                                    {key}
                                                </div>
                                                <div className="mt-1 font-mono text-sm font-medium text-slate-100">
                                                    {value}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        Detailed engineering telemetry is provided upon End-User Certificate review.
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Procurement Panel */}
                    <div className="lg:col-span-5">
                        <Card className="sticky top-24 border-amber-500/30 bg-card/90">
                            <CardHeader className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <Badge variant="amber" className="font-mono">
                                        SKU: {product.sku}
                                    </Badge>
                                    <Badge variant="outline" className="font-mono text-sky-300">
                                        {product.clearance_tier}
                                    </Badge>
                                </div>
                                <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                                    {product.name}
                                </h1>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {product.description}
                                </p>
                            </CardHeader>

                            <CardContent className="space-y-5">
                                <div className="grid grid-cols-2 gap-3 rounded-lg border border-border/70 bg-background/50 p-3.5 text-xs">
                                    <div className="flex items-center gap-2">
                                        <Building2 className="size-4 text-sky-400" />
                                        <div>
                                            <div className="text-muted-foreground">Manufacturer</div>
                                            <div className="font-medium text-slate-200">
                                                {product.manufacturer}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Globe className="size-4 text-amber-400" />
                                        <div>
                                            <div className="text-muted-foreground">Origin</div>
                                            <div className="font-medium text-slate-200">
                                                {product.origin_country}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <Separator />

                                <div className="flex items-end justify-between">
                                    <div>
                                        <div className="font-mono text-xs uppercase text-muted-foreground">
                                            Unit Acquisition Price
                                        </div>
                                        <div className="font-display text-3xl font-bold text-amber-400">
                                            {formatCurrency(product.unit_price)}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-mono text-xs uppercase text-muted-foreground">
                                            Hangar Stock
                                        </div>
                                        <div className="font-mono text-sm font-semibold text-emerald-400">
                                            {product.stock_quantity} available
                                        </div>
                                    </div>
                                </div>

                                {/* Quantity + Add to Requisition */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">
                                            Requisition Quantity
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="outline"
                                                onClick={() =>
                                                    setQuantity((q) => Math.max(1, q - 1))
                                                }
                                                disabled={quantity <= 1}
                                            >
                                                <Minus className="size-4" />
                                            </Button>
                                            <span className="w-10 text-center font-mono text-base font-semibold">
                                                {quantity}
                                            </span>
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="outline"
                                                onClick={() =>
                                                    setQuantity((q) => Math.min(maxQty, q + 1))
                                                }
                                                disabled={quantity >= maxQty}
                                            >
                                                <Plus className="size-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    <Button
                                        size="lg"
                                        className="w-full"
                                        onClick={handleAddToCart}
                                        disabled={submitting || product.stock_quantity <= 0}
                                    >
                                        {added ? (
                                            <>
                                                <Check className="size-4" />
                                                Added to Requisition Cart
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart className="size-4" />
                                                Add to Requisition Cart —{' '}
                                                {formatCurrency(product.unit_price * quantity)}
                                            </>
                                        )}
                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="w-full"
                                        asChild
                                    >
                                        <Link href={route('cart.index')}>
                                            Inspect Requisition Cart
                                        </Link>
                                    </Button>
                                </div>

                                <div className="flex items-start gap-2.5 rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 text-xs text-slate-300">
                                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sky-400" />
                                    <span>
                                        Requires verified organization clearance reference upon
                                        formal procurement submission.
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Related Platforms */}
                {relatedProducts.length > 0 && (
                    <div className="mt-16 border-t border-border/80 pt-10">
                        <h2 className="mb-6 font-display text-2xl font-bold">
                            Related Platforms in {product.category?.name}
                        </h2>
                        <div className="grid gap-6 md:grid-cols-3">
                            {relatedProducts.map((related) => (
                                <ProductCard key={related.id} product={related} />
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </JetGridLayout>
    );
}
