import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, FileCheck2 } from 'lucide-react';
import { OrderStatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { Order, OrderStatus, PaginatedData } from '@/types';

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
    { value: 'pending_review', label: 'Pending Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'in_production', label: 'In Production' },
    { value: 'dispatched', label: 'Dispatched' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminOrders({
    orders,
}: {
    orders: PaginatedData<Order>;
}) {
    const updateStatus = (orderId: number, status: OrderStatus) => {
        router.patch(
            route('admin.orders.update', orderId),
            { status },
            { preserveScroll: true },
        );
    };

    return (
        <JetGridLayout>
            <Head title="Command Admin — Procurement Orders" />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-6">
                    <div>
                        <Link
                            href={route('admin.products.index')}
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-amber-400"
                        >
                            <ArrowLeft className="size-4" />
                            Back to Fleet Inventory
                        </Link>
                        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
                            Command Orders Review
                        </h1>
                    </div>
                </div>

                <Card className="overflow-hidden border-border/80 bg-card/85 py-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border/80 bg-slate-950/60 font-mono text-xs uppercase text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3.5">Order #</th>
                                    <th className="px-4 py-3.5">Entity / Officer</th>
                                    <th className="px-4 py-3.5">Clearance Ref</th>
                                    <th className="px-4 py-3.5">Total</th>
                                    <th className="px-4 py-3.5">Current Status</th>
                                    <th className="px-4 py-3.5">Update Stage</th>
                                    <th className="px-4 py-3.5 text-right">Dossier</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60">
                                {orders.data.map((order) => (
                                    <tr
                                        key={order.id}
                                        className="transition-colors hover:bg-accent/30"
                                    >
                                        <td className="px-4 py-3.5 font-mono font-semibold text-amber-400">
                                            {order.order_number}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-medium text-foreground">
                                                {order.organization_name}
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {order.contact_name} · {order.contact_email}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 font-mono text-xs text-sky-300">
                                            {order.clearance_reference}
                                        </td>
                                        <td className="px-4 py-3.5 font-mono font-semibold">
                                            {formatCurrency(order.total_amount)}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <OrderStatusBadge status={order.status} />
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <Select
                                                value={order.status}
                                                onValueChange={(value) =>
                                                    updateStatus(order.id, value as OrderStatus)
                                                }
                                            >
                                                <SelectTrigger className="w-44 h-8 text-xs">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {STATUS_OPTIONS.map((opt) => (
                                                        <SelectItem
                                                            key={opt.value}
                                                            value={opt.value}
                                                        >
                                                            {opt.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </td>
                                        <td className="px-4 py-3.5 text-right">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link
                                                    href={route('orders.show', order.order_number)}
                                                >
                                                    <FileCheck2 className="size-3.5" />
                                                    View
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </section>
        </JetGridLayout>
    );
}
