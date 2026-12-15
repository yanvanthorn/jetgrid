import { type FormEvent } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { CartItem, SharedProps } from '@/types';

interface CheckoutProps {
    items: CartItem[];
    summary: {
        count: number;
        total: number;
    };
}

export default function CheckoutIndex({ items, summary }: CheckoutProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth.user;

    const form = useForm({
        organization_name: user?.organization ?? '',
        contact_name: user?.name ?? '',
        contact_email: user?.email ?? '',
        clearance_reference: '',
        shipping_destination: '',
        payment_method: 'Wire Escrow / Defense LC',
        notes: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.post(route('orders.store'));
    };

    return (
        <JetGridLayout>
            <Head title="Procurement Checkout" />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <Link
                        href={route('cart.index')}
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-amber-400"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Requisition Cart
                    </Link>
                    <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
                        Formal Procurement Submission
                    </h1>
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                    <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
                        <Card className="border-border/80 bg-card/85">
                            <CardHeader>
                                <CardTitle className="font-display text-xl">
                                    Authorized Entity &amp; Delivery Coordinates
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="organization_name">
                                            Organization / Agency Name
                                        </Label>
                                        <Input
                                            id="organization_name"
                                            value={form.data.organization_name}
                                            onChange={(e) =>
                                                form.setData('organization_name', e.target.value)
                                            }
                                            placeholder="Vanguard Defense Logistics"
                                        />
                                        {form.errors.organization_name && (
                                            <p className="text-xs text-destructive">
                                                {form.errors.organization_name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="clearance_reference">
                                            End-User Clearance / License Reference
                                        </Label>
                                        <Input
                                            id="clearance_reference"
                                            value={form.data.clearance_reference}
                                            onChange={(e) =>
                                                form.setData('clearance_reference', e.target.value)
                                            }
                                            placeholder="EUC-2026-88412"
                                        />
                                        {form.errors.clearance_reference && (
                                            <p className="text-xs text-destructive">
                                                {form.errors.clearance_reference}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="contact_name">Procurement Officer</Label>
                                        <Input
                                            id="contact_name"
                                            value={form.data.contact_name}
                                            onChange={(e) =>
                                                form.setData('contact_name', e.target.value)
                                            }
                                        />
                                        {form.errors.contact_name && (
                                            <p className="text-xs text-destructive">
                                                {form.errors.contact_name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="contact_email">Official Email</Label>
                                        <Input
                                            id="contact_email"
                                            type="email"
                                            value={form.data.contact_email}
                                            onChange={(e) =>
                                                form.setData('contact_email', e.target.value)
                                            }
                                        />
                                        {form.errors.contact_email && (
                                            <p className="text-xs text-destructive">
                                                {form.errors.contact_email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="shipping_destination">
                                        Delivery Airfield / Base / Port Destination
                                    </Label>
                                    <Textarea
                                        id="shipping_destination"
                                        value={form.data.shipping_destination}
                                        onChange={(e) =>
                                            form.setData('shipping_destination', e.target.value)
                                        }
                                        placeholder="Hangar / Base designation, city, postal code, country"
                                    />
                                    {form.errors.shipping_destination && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.shipping_destination}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Settlement Mechanism</Label>
                                    <Select
                                        value={form.data.payment_method}
                                        onValueChange={(value) =>
                                            form.setData('payment_method', value)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Wire Escrow / Defense LC">
                                                Wire Escrow / Defense Letter of Credit
                                            </SelectItem>
                                            <SelectItem value="Sovereign Treasury Transfer">
                                                Sovereign Treasury Transfer
                                            </SelectItem>
                                            <SelectItem value="Corporate Aviation Financing">
                                                Corporate Aviation Financing
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="notes">
                                        Configuration &amp; Logistics Notes (Optional)
                                    </Label>
                                    <Textarea
                                        id="notes"
                                        value={form.data.notes}
                                        onChange={(e) => form.setData('notes', e.target.value)}
                                        placeholder="Specify livery, avionics package, crating, or ferry pilot instructions..."
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full"
                                    disabled={form.processing}
                                >
                                    <Lock className="size-4" />
                                    {form.processing
                                        ? 'Transmitting Requisition...'
                                        : `Submit Procurement Order (${formatCurrency(summary.total)})`}
                                </Button>
                            </CardContent>
                        </Card>
                    </form>

                    {/* Order Manifest */}
                    <div className="lg:col-span-5">
                        <Card className="sticky top-24 border-amber-500/30 bg-card/90">
                            <CardHeader>
                                <CardTitle className="font-display text-xl">
                                    Requisition Manifest ({summary.count} units)
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    {items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-start justify-between gap-3 text-sm"
                                        >
                                            <div>
                                                <div className="font-medium text-foreground">
                                                    {item.product.name}
                                                </div>
                                                <div className="font-mono text-xs text-muted-foreground">
                                                    {item.product.sku} × {item.quantity}
                                                </div>
                                            </div>
                                            <div className="font-mono font-semibold text-amber-400">
                                                {formatCurrency(
                                                    item.product.unit_price * item.quantity,
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Separator />

                                <div className="flex items-baseline justify-between">
                                    <span className="font-medium">Total Contract Value</span>
                                    <span className="font-display text-2xl font-bold text-amber-400">
                                        {formatCurrency(summary.total)}
                                    </span>
                                </div>

                                <div className="flex items-start gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-slate-300">
                                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Stock allocation is reserved immediately upon submission and
                                        enters JetGrid Command Compliance Review.
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </JetGridLayout>
    );
}
