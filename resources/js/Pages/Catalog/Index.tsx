import { type FormEvent, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import type { Category, PaginatedData, Product } from '@/types';

interface CatalogIndexProps {
    products: PaginatedData<Product>;
    categories: Category[];
    filters: {
        search: string;
        category: string;
        availability: string;
        sort: string;
    };
}

export default function CatalogIndex({
    products,
    categories,
    filters,
}: CatalogIndexProps) {
    const [search, setSearch] = useState(filters.search);

    const applyFilters = (next: Partial<CatalogIndexProps['filters']>) => {
        const merged = {
            ...filters,
            search,
            ...next,
        };

        const params: Record<string, string> = {};
        if (merged.search.trim()) {
            params.search = merged.search.trim();
        }
        if (merged.category && merged.category !== 'all') {
            params.category = merged.category;
        }
        if (merged.availability && merged.availability !== 'all') {
            params.availability = merged.availability;
        }
        if (merged.sort && merged.sort !== 'featured') {
            params.sort = merged.sort;
        }

        router.get(route('catalog.index'), params, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleSearchSubmit = (e: FormEvent) => {
        e.preventDefault();
        applyFilters({ search });
    };

    const handleReset = () => {
        setSearch('');
        router.get(route('catalog.index'));
    };

    const activeCategory = categories.find((c) => c.slug === filters.category);

    return (
        <JetGridLayout>
            <Head title="Platform Catalog" />

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8 flex flex-col gap-3 border-b border-border/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                            JetGrid Armory &amp; Hangar Index
                        </span>
                        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                            {activeCategory ? activeCategory.name : 'All Aerospace & Defense Platforms'}
                        </h1>
                        <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                            {activeCategory
                                ? activeCategory.description
                                : 'Filter across airplanes, combat aircraft, autonomous drones, armored vehicles, and tactical small arms.'}
                        </p>
                    </div>
                    <Badge variant="tactical" className="font-mono">
                        {products.total} Platform(s) Matched
                    </Badge>
                </div>

                {/* Category Pill Tabs */}
                <div className="mb-6 flex flex-wrap gap-2">
                    <Button
                        size="sm"
                        variant={filters.category === 'all' ? 'default' : 'outline'}
                        onClick={() => applyFilters({ category: 'all' })}
                    >
                        All Divisions
                    </Button>
                    {categories.map((cat) => (
                        <Button
                            key={cat.id}
                            size="sm"
                            variant={filters.category === cat.slug ? 'default' : 'outline'}
                            onClick={() => applyFilters({ category: cat.slug })}
                        >
                            {cat.name}
                            <span className="ml-1 font-mono text-[11px] opacity-75">
                                ({cat.products_count ?? 0})
                            </span>
                        </Button>
                    ))}
                </div>

                {/* Search + Filter Controls */}
                <div className="mb-8 grid gap-3 rounded-xl border border-border/80 bg-card/70 p-4 md:grid-cols-12">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex gap-2 md:col-span-6"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search model, manufacturer, SKU (e.g. F-35, Barrett, MQ-9B)..."
                                className="pl-9"
                            />
                        </div>
                        <Button type="submit" variant="secondary">
                            Search
                        </Button>
                    </form>

                    <div className="md:col-span-3">
                        <Select
                            value={filters.availability}
                            onValueChange={(value) => applyFilters({ availability: value })}
                        >
                            <SelectTrigger>
                                <SlidersHorizontal className="size-3.5 text-muted-foreground" />
                                <SelectValue placeholder="Availability" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Availability</SelectItem>
                                <SelectItem value="in_stock">Ready Stock</SelectItem>
                                <SelectItem value="made_to_order">Made to Order</SelectItem>
                                <SelectItem value="restricted">FMS Restricted</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex gap-2 md:col-span-3">
                        <Select
                            value={filters.sort}
                            onValueChange={(value) => applyFilters({ sort: value })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Sort order" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="featured">Sort: Featured</SelectItem>
                                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                                <SelectItem value="price_desc">Price: High to Low</SelectItem>
                                <SelectItem value="name_asc">Name: A to Z</SelectItem>
                                <SelectItem value="newest">Newest Added</SelectItem>
                            </SelectContent>
                        </Select>

                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={handleReset}
                            title="Reset filters"
                        >
                            <RotateCcw className="size-4" />
                        </Button>
                    </div>
                </div>

                {/* Product Grid */}
                {products.data.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border p-12 text-center">
                        <h3 className="font-display text-xl font-semibold">
                            No matching platforms found
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Try clearing your search query or switching to another tactical division.
                        </p>
                        <Button className="mt-4" onClick={handleReset}>
                            Reset All Filters
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {products.data.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {products.last_page > 1 && (
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                        {products.links.map((link, idx) => {
                            const label = link.label
                                .replace('&laquo;', '«')
                                .replace('&raquo;', '»');

                            if (!link.url) {
                                return (
                                    <Button
                                        key={idx}
                                        size="sm"
                                        variant="outline"
                                        disabled
                                    >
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
                                    <Link href={link.url} preserveScroll>
                                        {label}
                                    </Link>
                                </Button>
                            );
                        })}
                    </div>
                )}
            </section>
        </JetGridLayout>
    );
}
