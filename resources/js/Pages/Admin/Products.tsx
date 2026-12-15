import { type FormEvent, useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    Edit3,
    Package,
    Plus,
    Shield,
    Trash2,
    X,
} from 'lucide-react';
import { AvailabilityBadge } from '@/components/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { Category, PaginatedData, Product } from '@/types';

interface AdminProductsProps {
    products: PaginatedData<Product>;
    categories: Category[];
    stats: {
        totalProducts: number;
        totalStock: number;
        pendingOrders: number;
        totalOrdersValue: number;
    };
}

interface SpecRow {
    key: string;
    value: string;
}

export default function AdminProducts({
    products,
    categories,
    stats,
}: AdminProductsProps) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [specRows, setSpecRows] = useState<SpecRow[]>([
        { key: 'Top Speed', value: '' },
        { key: 'Range', value: '' },
    ]);

    const form = useForm({
        category_id: categories[0]?.id ? String(categories[0].id) : '',
        name: '',
        sku: '',
        manufacturer: '',
        origin_country: '',
        unit_price: '',
        stock_quantity: '1',
        availability_status: 'in_stock' as Product['availability_status'],
        clearance_tier: 'Tier-2 Licensed',
        summary: '',
        description: '',
        image_url: '',
        is_featured: false,
        specs: {} as Record<string, string>,
    });

    const openCreateModal = () => {
        setEditingProduct(null);
        form.reset();
        form.clearErrors();
        form.setData({
            category_id: categories[0]?.id ? String(categories[0].id) : '',
            name: '',
            sku: '',
            manufacturer: '',
            origin_country: '',
            unit_price: '',
            stock_quantity: '1',
            availability_status: 'in_stock',
            clearance_tier: 'Tier-2 Licensed',
            summary: '',
            description: '',
            image_url: '',
            is_featured: false,
            specs: {},
        });
        setSpecRows([
            { key: 'Speed', value: '' },
            { key: 'Range', value: '' },
        ]);
        setDialogOpen(true);
    };

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        form.clearErrors();
        form.setData({
            category_id: String(product.category_id),
            name: product.name,
            sku: product.sku,
            manufacturer: product.manufacturer,
            origin_country: product.origin_country,
            unit_price: String(product.unit_price),
            stock_quantity: String(product.stock_quantity),
            availability_status: product.availability_status,
            clearance_tier: product.clearance_tier,
            summary: product.summary,
            description: product.description,
            image_url: product.image_url,
            is_featured: product.is_featured,
            specs: product.specs ?? {},
        });

        const entries = Object.entries(product.specs ?? {}).map(([key, value]) => ({
            key,
            value,
        }));
        setSpecRows(entries.length > 0 ? entries : [{ key: 'Speed', value: '' }]);
        setDialogOpen(true);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const specsObj: Record<string, string> = {};
        for (const row of specRows) {
            if (row.key.trim() && row.value.trim()) {
                specsObj[row.key.trim()] = row.value.trim();
            }
        }

        form.transform((data) => ({
            ...data,
            category_id: Number(data.category_id),
            unit_price: Number(data.unit_price),
            stock_quantity: Number(data.stock_quantity),
            specs: specsObj,
        }));

        if (editingProduct) {
            form.patch(route('admin.products.update', editingProduct.id), {
                onSuccess: () => setDialogOpen(false),
            });
        } else {
            form.post(route('admin.products.store'), {
                onSuccess: () => setDialogOpen(false),
            });
        }
    };

    const handleDelete = (product: Product) => {
        if (!window.confirm(`Remove ${product.name} (${product.sku}) from JetGrid?`)) {
            return;
        }
        router.delete(route('admin.products.destroy', product.id), {
            preserveScroll: true,
        });
    };

    return (
        <JetGridLayout>
            <Head title="Command Admin — Fleet Inventory" />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-6">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                            Command Administrator Console
                        </span>
                        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
                            Fleet &amp; Armory Inventory
                        </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href={route('admin.orders.index')}>
                                <Shield className="size-4 text-sky-400" />
                                Review Orders ({stats.pendingOrders})
                            </Link>
                        </Button>
                        <Button onClick={openCreateModal}>
                            <Plus className="size-4" />
                            Add Platform
                        </Button>
                    </div>
                </div>

                {/* KPI Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-border/80 bg-card/80">
                        <CardHeader className="pb-2">
                            <CardTitle className="font-mono text-xs uppercase text-muted-foreground">
                                Listed Platforms
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="font-display text-3xl font-bold">
                            {stats.totalProducts}
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 bg-card/80">
                        <CardHeader className="pb-2">
                            <CardTitle className="font-mono text-xs uppercase text-muted-foreground">
                                Hangar Ready Stock
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="font-display text-3xl font-bold text-sky-400">
                            {stats.totalStock}
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 bg-card/80">
                        <CardHeader className="pb-2">
                            <CardTitle className="font-mono text-xs uppercase text-muted-foreground">
                                Pending Review Orders
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="font-display text-3xl font-bold text-amber-400">
                            {stats.pendingOrders}
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 bg-card/80">
                        <CardHeader className="pb-2">
                            <CardTitle className="font-mono text-xs uppercase text-muted-foreground">
                                Total Orders Volume
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="font-display text-2xl font-bold text-emerald-400">
                            {formatCurrency(stats.totalOrdersValue)}
                        </CardContent>
                    </Card>
                </div>

                {/* Products Table */}
                <Card className="overflow-hidden border-border/80 bg-card/85 py-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border/80 bg-slate-950/60 font-mono text-xs uppercase text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3.5">Platform</th>
                                    <th className="px-4 py-3.5">Division</th>
                                    <th className="px-4 py-3.5">Price</th>
                                    <th className="px-4 py-3.5">Stock</th>
                                    <th className="px-4 py-3.5">Status</th>
                                    <th className="px-4 py-3.5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60">
                                {products.data.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="transition-colors hover:bg-accent/30"
                                    >
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="h-10 w-16 rounded object-cover bg-slate-950"
                                                />
                                                <div>
                                                    <div className="font-medium text-foreground">
                                                        {product.name}
                                                    </div>
                                                    <div className="font-mono text-xs text-muted-foreground">
                                                        {product.sku} · {product.manufacturer}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <Badge variant="secondary">
                                                {product.category?.name}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3.5 font-mono text-amber-400">
                                            {formatCurrency(product.unit_price)}
                                        </td>
                                        <td className="px-4 py-3.5 font-mono">
                                            {product.stock_quantity}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <AvailabilityBadge status={product.availability_status} />
                                        </td>
                                        <td className="px-4 py-3.5 text-right">
                                            <div className="inline-flex gap-1.5">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="size-8"
                                                    onClick={() => openEditModal(product)}
                                                    title="Edit platform"
                                                >
                                                    <Edit3 className="size-3.5" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-8 text-destructive hover:text-destructive"
                                                    onClick={() => handleDelete(product)}
                                                    title="Delete platform"
                                                >
                                                    <Trash2 className="size-3.5" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Pagination */}
                {products.last_page > 1 && (
                    <div className="flex flex-wrap justify-center gap-2">
                        {products.links.map((link, idx) => {
                            const label = link.label
                                .replace('&laquo;', '«')
                                .replace('&raquo;', '»');
                            if (!link.url) {
                                return (
                                    <Button key={idx} size="sm" variant="outline" disabled>
                                        {label}
                                    </Button>
                                );
                            }
                            return (
                                <Button
                                    key={idx}
                                    size="sm"
                                    variant={link.active ? 'default' : 'outline'}
                                    asChild
                                >
                                    <Link href={link.url}>{label}</Link>
                                </Button>
                            );
                        })}
                    </div>
                )}

                {/* Create / Edit Dialog */}
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 font-display text-xl">
                                <Package className="size-5 text-amber-400" />
                                {editingProduct
                                    ? `Edit ${editingProduct.name}`
                                    : 'Add New Platform to JetGrid'}
                            </DialogTitle>
                            <DialogDescription>
                                Configure unit pricing, division classification, stock allocation, and technical telemetry.
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label>Division Category</Label>
                                    <Select
                                        value={form.data.category_id}
                                        onValueChange={(value) =>
                                            form.setData('category_id', value)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((cat) => (
                                                <SelectItem
                                                    key={cat.id}
                                                    value={String(cat.id)}
                                                >
                                                    {cat.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="sku">SKU Code</Label>
                                    <Input
                                        id="sku"
                                        value={form.data.sku}
                                        onChange={(e) => form.setData('sku', e.target.value)}
                                        placeholder="JG-CMB-F22"
                                    />
                                    {form.errors.sku && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.sku}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="name">Platform Name</Label>
                                <Input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    placeholder="F-22 Raptor Air Dominance"
                                />
                                {form.errors.name && (
                                    <p className="text-xs text-destructive">
                                        {form.errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="manufacturer">Manufacturer</Label>
                                    <Input
                                        id="manufacturer"
                                        value={form.data.manufacturer}
                                        onChange={(e) =>
                                            form.setData('manufacturer', e.target.value)
                                        }
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="origin_country">Origin Country</Label>
                                    <Input
                                        id="origin_country"
                                        value={form.data.origin_country}
                                        onChange={(e) =>
                                            form.setData('origin_country', e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="space-y-1.5">
                                    <Label htmlFor="unit_price">Unit Price (USD)</Label>
                                    <Input
                                        id="unit_price"
                                        type="number"
                                        step="0.01"
                                        value={form.data.unit_price}
                                        onChange={(e) =>
                                            form.setData('unit_price', e.target.value)
                                        }
                                    />
                                    {form.errors.unit_price && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.unit_price}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="stock_quantity">Stock Units</Label>
                                    <Input
                                        id="stock_quantity"
                                        type="number"
                                        value={form.data.stock_quantity}
                                        onChange={(e) =>
                                            form.setData('stock_quantity', e.target.value)
                                        }
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label>Availability</Label>
                                    <Select
                                        value={form.data.availability_status}
                                        onValueChange={(value) =>
                                            form.setData(
                                                'availability_status',
                                                value as Product['availability_status'],
                                            )
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="in_stock">Ready Stock</SelectItem>
                                            <SelectItem value="made_to_order">
                                                Made to Order
                                            </SelectItem>
                                            <SelectItem value="restricted">
                                                FMS Restricted
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="clearance_tier">Clearance Tier</Label>
                                    <Input
                                        id="clearance_tier"
                                        value={form.data.clearance_tier}
                                        onChange={(e) =>
                                            form.setData('clearance_tier', e.target.value)
                                        }
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="image_url">
                                        Image Path (optional, defaults to division)
                                    </Label>
                                    <Input
                                        id="image_url"
                                        value={form.data.image_url}
                                        onChange={(e) =>
                                            form.setData('image_url', e.target.value)
                                        }
                                        placeholder="/images/catalog/combat-aircraft.jpg"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="summary">Short Summary</Label>
                                <Input
                                    id="summary"
                                    value={form.data.summary}
                                    onChange={(e) => form.setData('summary', e.target.value)}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="description">Detailed Description</Label>
                                <Textarea
                                    id="description"
                                    value={form.data.description}
                                    onChange={(e) =>
                                        form.setData('description', e.target.value)
                                    }
                                />
                            </div>

                            {/* Dynamic Specs Editor */}
                            <div className="space-y-2 rounded-lg border border-border/80 bg-background/50 p-3">
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                                        Technical Specifications
                                    </Label>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() =>
                                            setSpecRows((rows) => [
                                                ...rows,
                                                { key: '', value: '' },
                                            ])
                                        }
                                    >
                                        <Plus className="size-3.5" />
                                        Add Spec
                                    </Button>
                                </div>

                                {specRows.map((row, idx) => (
                                    <div key={idx} className="flex gap-2">
                                        <Input
                                            placeholder="Spec name (e.g. Caliber)"
                                            value={row.key}
                                            onChange={(e) => {
                                                const next = [...specRows];
                                                next[idx] = { ...row, key: e.target.value };
                                                setSpecRows(next);
                                            }}
                                        />
                                        <Input
                                            placeholder="Spec value (e.g. 7.62mm NATO)"
                                            value={row.value}
                                            onChange={(e) => {
                                                const next = [...specRows];
                                                next[idx] = { ...row, value: e.target.value };
                                                setSpecRows(next);
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="ghost"
                                            onClick={() =>
                                                setSpecRows((rows) =>
                                                    rows.filter((_, i) => i !== idx),
                                                )
                                            }
                                        >
                                            <X className="size-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>

                            <label className="flex items-center gap-2 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.is_featured}
                                    onChange={(e) =>
                                        form.setData('is_featured', e.target.checked)
                                    }
                                    className="rounded accent-amber-500"
                                />
                                Feature on JetGrid homepage showcase
                            </label>

                            <DialogFooter>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setDialogOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={form.processing}>
                                    {form.processing
                                        ? 'Saving...'
                                        : editingProduct
                                          ? 'Save Changes'
                                          : 'Publish Platform'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </section>
        </JetGridLayout>
    );
}
