import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { OrderStatusBadge } from '@/components/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { cn, formatCurrency } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

const TIMELINE_STEPS: { status: OrderStatus; label: string }[] = [
    { status: 'pending_review', label: 'Pending Review' },
    { status: 'approved', label: 'Approved' },
    { status: 'in_production', label: 'In Production' },
    { status: 'dispatched', label: 'Dispatched' },
    { status: 'delivered', label: 'Delivered' },
];

export default function OrdersShow({ order }: { order: Order }) {
    const activeIndex = TIMELINE_STEPS.findIndex((s) => s.status === order.status);

    return (
        <JetGridLayout>
            <Head title={`Order ${order.order_number}`} />

            <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
                <div>
                    <Link
                        href={route('orders.index')}
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-amber-400"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Procurement Orders
                    </Link>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="font-display text-3xl font-bold tracking-tight">
                                    {order.order_number}
                                </h1>
                                <OrderStatusBadge status={order.status} />
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Submitted {new Date(order.created_at).toLocaleString()} ·{' '}
                                {order.organization_name}
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="font-mono text-xs uppercase text-muted-foreground">
                                Total Contract Value
                            </div>
                            <div className="font-display text-3xl font-bold text-amber-400">
                                {formatCurrency(order.total_amount)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Progression */}
                {order.status !== 'cancelled' && (
                    <Card className="border-border/80 bg-card/85">
                        <CardHeader>
                            <CardTitle className="font-display text-base">
                                Fulfillment &amp; Clearance Timeline
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                                {TIMELINE_STEPS.map((step, index) => {
                                    const completed = activeIndex >= index;
                                    return (
                                        <div
                                            key={step.status}
                                            className={cn(
                                                'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs',
                                                completed
                                                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                                                    : 'border-border/60 bg-background/40 text-muted-foreground',
                                            )}
                                        >
                                            <CheckCircle2
                                                className={cn(
                                                    'size-4 shrink-0',
                                                    completed
                                                        ? 'text-amber-400'
                                                        : 'text-muted-foreground/40',
                                                )}
                                            />
                                            <span className="font-medium">{step.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                )}

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="border-border/80 bg-card/85">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-display text-base">
                                <ShieldCheck className="size-4 text-sky-400" />
                                Clearance &amp; Settlement
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Officer</span>
                                <span>{order.contact_name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Official Email</span>
                                <span>{order.contact_email}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Clearance Ref</span>
                                <Badge variant="tactical" className="font-mono">
                                    {order.clearance_reference}
                                </Badge>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Payment</span>
                                <span>{order.payment_method}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 bg-card/85">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-display text-base">
                                <MapPin className="size-4 text-amber-400" />
                                Delivery Coordinates
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <p className="text-slate-200">{order.shipping_destination}</p>
                            {order.notes && (
                                <>
                                    <Separator />
                                    <div>
                                        <div className="font-mono text-xs uppercase text-muted-foreground">
                                            Logistics Notes
                                        </div>
                                        <p className="mt-1 text-muted-foreground">{order.notes}</p>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Line Items */}
                <Card className="border-border/80 bg-card/85">
                    <CardHeader>
                        <CardTitle className="font-display text-lg">
                            Manifest Line Items
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {(order.items ?? []).map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between gap-2 rounded-lg border border-border/70 bg-background/50 p-4 sm:flex-row sm:items-center"
                            >
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="secondary">{item.category_name}</Badge>
                                        <span className="font-mono text-xs text-muted-foreground">
                                            {item.product_sku}
                                        </span>
                                    </div>
                                    <div className="mt-1 font-medium text-foreground">
                                        {item.product_name}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {formatCurrency(item.unit_price)} × {item.quantity} unit(s)
                                    </div>
                                </div>
                                <div className="font-display text-lg font-bold text-amber-400">
                                    {formatCurrency(item.subtotal)}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </section>
        </JetGridLayout>
    );
}
