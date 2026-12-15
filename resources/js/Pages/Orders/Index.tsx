import { Head, Link } from '@inertiajs/react';
import { ArrowRight, FileCheck2, Package } from 'lucide-react';
import { OrderStatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { Order, PaginatedData } from '@/types';

export default function OrdersIndex({
    orders,
}: {
    orders: PaginatedData<Order>;
}) {
    return (
        <JetGridLayout>
            <Head title="Procurement Orders" />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-6">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                            Requisition Ledger
                        </span>
                        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
                            Procurement Orders
                        </h1>
                    </div>
                    <Button asChild>
                        <Link href={route('catalog.index')}>
                            Acquire Additional Platforms
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                </div>

                {orders.data.length === 0 ? (
                    <Card className="border-dashed py-14 text-center">
                        <CardContent className="flex flex-col items-center gap-3">
                            <Package className="size-10 text-muted-foreground" />
                            <h2 className="font-display text-xl font-semibold">
                                No procurement orders yet
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Add aircraft, drones, armored vehicles, or firearms to your cart and submit a requisition.
                            </p>
                            <Button asChild className="mt-2">
                                <Link href={route('catalog.index')}>Explore Catalog</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {orders.data.map((order) => (
                            <Card
                                key={order.id}
                                className="border-border/80 bg-card/85 transition-colors hover:border-amber-500/40"
                            >
                                <CardContent className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                    <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <span className="font-mono text-sm font-bold text-amber-400">
                                                {order.order_number}
                                            </span>
                                            <OrderStatusBadge status={order.status} />
                                            <span className="font-mono text-xs text-muted-foreground">
                                                {new Date(order.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="font-medium text-foreground">
                                            {order.organization_name} —{' '}
                                            <span className="text-muted-foreground">
                                                Ref: {order.clearance_reference}
                                            </span>
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {order.items_count ?? order.items?.length ?? 0} line
                                            item(s) · Destination: {order.shipping_destination}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                                        <div className="text-right">
                                            <div className="font-mono text-[11px] uppercase text-muted-foreground">
                                                Contract Value
                                            </div>
                                            <div className="font-display text-xl font-bold text-foreground">
                                                {formatCurrency(order.total_amount)}
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('orders.show', order.order_number)}>
                                                <FileCheck2 className="size-4" />
                                                Dossier
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </section>
        </JetGridLayout>
    );
}
