import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Crosshair,
    Plane,
    Radar,
    Shield,
    ShieldCheck,
    Truck,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import { formatCurrency } from '@/lib/utils';
import type { Category, Product } from '@/types';

interface HomeProps {
    categories: Category[];
    featuredProducts: Product[];
    metrics: {
        platformsCount: number;
        categoriesCount: number;
        readyUnits: number;
        fleetValuation: number;
    };
}

const DIVISION_ICONS: Record<string, typeof Plane> = {
    airplane: Plane,
    'combat-aircraft': Radar,
    drone: Radar,
    'armored-vehicle': Shield,
    gun: Crosshair,
};

export default function Home({
    categories,
    featuredProducts,
    metrics,
}: HomeProps) {
    return (
        <JetGridLayout>
            <Head title="Aerospace & Defense Marketplace" />

            {/* Hero Showcase */}
            <section className="jetgrid-radial-glow relative overflow-hidden border-b border-border/80">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
                    <div className="space-y-6 lg:col-span-6">
                        <Badge variant="amber" className="gap-1.5 px-3 py-1 font-mono text-xs">
                            <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
                            JETGRID DEFENSE & AVIATION EXCHANGE
                        </Badge>

                        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                            Next-Gen Air, Armor &{' '}
                            <span className="text-amber-400">Tactical Systems</span>
                        </h1>

                        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Direct verified procurement across five strategic divisions:
                            executive &amp; airlift airplanes, stealth combat aircraft,
                            autonomous drones, armored vehicles, and precision small arms.
                        </p>

                        <div className="flex flex-wrap gap-3 pt-1">
                            <Button size="lg" asChild>
                                <Link href={route('catalog.index')}>
                                    Explore Full Armory
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link
                                    href={route('catalog.index', {
                                        category: 'combat-aircraft',
                                    })}
                                >
                                    Combat Aviation
                                </Link>
                            </Button>
                        </div>

                        {/* Telemetry Strip */}
                        <div className="grid grid-cols-2 gap-4 border-t border-border/70 pt-6 sm:grid-cols-4">
                            <div>
                                <div className="font-mono text-xs uppercase text-muted-foreground">
                                    Platforms
                                </div>
                                <div className="font-display text-2xl font-bold text-foreground">
                                    {metrics.platformsCount}
                                </div>
                            </div>
                            <div>
                                <div className="font-mono text-xs uppercase text-muted-foreground">
                                    Divisions
                                </div>
                                <div className="font-display text-2xl font-bold text-amber-400">
                                    {metrics.categoriesCount}
                                </div>
                            </div>
                            <div>
                                <div className="font-mono text-xs uppercase text-muted-foreground">
                                    Ready Units
                                </div>
                                <div className="font-display text-2xl font-bold text-sky-300">
                                    {metrics.readyUnits}
                                </div>
                            </div>
                            <div>
                                <div className="font-mono text-xs uppercase text-muted-foreground">
                                    Fleet Value
                                </div>
                                <div className="font-display text-xl font-bold text-foreground">
                                    {formatCurrency(metrics.fleetValuation)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-slate-950 shadow-2xl shadow-amber-500/10">
                            <img
                                src="/images/catalog/hero-hangar.jpg"
                                alt="JetGrid Stealth Hangar"
                                className="aspect-video w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur-md">
                                <div>
                                    <div className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                                        Command Hangar Bay 01
                                    </div>
                                    <div className="text-sm font-medium text-slate-100">
                                        Verified Export &amp; FMS Requisition Desk Online
                                    </div>
                                </div>
                                <Badge variant="success">ISO / NATO Compliant</Badge>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Five Tactical Divisions */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                            01 // Tactical Divisions
                        </span>
                        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight">
                            Browse by Platform Category
                        </h2>
                    </div>
                    <Button variant="ghost" asChild>
                        <Link href={route('catalog.index')}>
                            View all divisions
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                    {categories.map((category) => {
                        const Icon = DIVISION_ICONS[category.slug] ?? Plane;
                        return (
                            <Link
                                key={category.id}
                                href={route('catalog.index', {
                                    category: category.slug,
                                })}
                                className="group relative flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/50"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                                    <img
                                        src={category.image_url}
                                        alt={category.name}
                                        className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                                    <div className="absolute top-3 left-3 flex size-8 items-center justify-center rounded-md border border-amber-500/40 bg-slate-950/85 text-amber-400">
                                        <Icon className="size-4" />
                                    </div>
                                    <Badge
                                        variant="secondary"
                                        className="absolute top-3 right-3 font-mono text-[11px]"
                                    >
                                        {category.products_count ?? 0} units
                                    </Badge>
                                </div>
                                <div className="flex flex-1 flex-col justify-between p-4">
                                    <div>
                                        <h3 className="font-display text-lg font-semibold group-hover:text-amber-400 transition-colors">
                                            {category.name}
                                        </h3>
                                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                            {category.tagline}
                                        </p>
                                    </div>
                                    <div className="mt-4 flex items-center gap-1 font-mono text-xs text-amber-400">
                                        <span>Inspect Division</span>
                                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Featured Flagship Platforms */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
                            02 // Flagship Allocation
                        </span>
                        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight">
                            Featured Combat &amp; Utility Systems
                        </h2>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href={route('catalog.index')}>
                            Open Full Marketplace
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Procurement Workflow Strip */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-6 md:grid-cols-3">
                    <Card className="border-border/80 bg-card/70">
                        <CardContent className="space-y-3 pt-2">
                            <div className="flex size-10 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
                                <ShieldCheck className="size-5" />
                            </div>
                            <h3 className="font-display text-lg font-semibold">
                                Clearance-Verified Requisitions
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Submit end-user certificates and compliance references cleanly
                                during checkout with transparent status tracking.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 bg-card/70">
                        <CardContent className="space-y-3 pt-2">
                            <div className="flex size-10 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                                <CheckCircle2 className="size-5" />
                            </div>
                            <h3 className="font-display text-lg font-semibold">
                                Full Telemetry &amp; Spec Sheets
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Inspect speed, range, payload, caliber, and powerplant profiles
                                across airplanes, fighters, drones, tanks, and rifles.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 bg-card/70">
                        <CardContent className="space-y-3 pt-2">
                            <div className="flex size-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                                <Truck className="size-5" />
                            </div>
                            <h3 className="font-display text-lg font-semibold">
                                Armored &amp; Air-Freight Dispatch
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Coordinated hangar ferry flights, sea-lift crating, and
                                encrypted logistics tracking from order approval to delivery.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </JetGridLayout>
    );
}
