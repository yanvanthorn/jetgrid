import { type FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ShieldPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { JetGridLayout } from '@/layouts/JetGridLayout';

export default function Register() {
    const form = useForm({
        name: '',
        email: '',
        organization: '',
        clearance_level: 'Tier-1 Commercial',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(route('register'));
    };

    return (
        <JetGridLayout>
            <Head title="Register Organization" />

            <section className="mx-auto flex max-w-lg flex-col justify-center px-4 py-12 sm:px-6">
                <Card className="border-amber-500/25 bg-card/90 shadow-xl">
                    <CardHeader className="space-y-2 text-center">
                        <div className="mx-auto flex size-11 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400">
                            <ShieldPlus className="size-6" />
                        </div>
                        <CardTitle className="font-display text-2xl">
                            Register Procurement Account
                        </CardTitle>
                        <CardDescription>
                            Create a JetGrid buyer credential for aviation, UAV, armor, and small-arms acquisition.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <form onSubmit={submit} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        value={form.data.name}
                                        onChange={(e) => form.setData('name', e.target.value)}
                                        placeholder="Marcus Thorne"
                                    />
                                    {form.errors.name && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Official Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={form.data.email}
                                        onChange={(e) => form.setData('email', e.target.value)}
                                        placeholder="officer@agency.org"
                                    />
                                    {form.errors.email && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.email}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="organization">Organization / Agency</Label>
                                    <Input
                                        id="organization"
                                        value={form.data.organization}
                                        onChange={(e) =>
                                            form.setData('organization', e.target.value)
                                        }
                                        placeholder="Apex Aviation Group"
                                    />
                                    {form.errors.organization && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.organization}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Requested Clearance Tier</Label>
                                    <Select
                                        value={form.data.clearance_level}
                                        onValueChange={(value) =>
                                            form.setData('clearance_level', value)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Tier-1 Commercial">
                                                Tier-1 Commercial
                                            </SelectItem>
                                            <SelectItem value="Tier-2 Licensed">
                                                Tier-2 Licensed Contractor
                                            </SelectItem>
                                            <SelectItem value="Tier-3 Allied Defense">
                                                Tier-3 Allied Defense
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={form.data.password}
                                        onChange={(e) => form.setData('password', e.target.value)}
                                    />
                                    {form.errors.password && (
                                        <p className="text-xs text-destructive">
                                            {form.errors.password}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password_confirmation">
                                        Confirm Password
                                    </Label>
                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        value={form.data.password_confirmation}
                                        onChange={(e) =>
                                            form.setData('password_confirmation', e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={form.processing}
                            >
                                {form.processing ? 'Provisioning Account...' : 'Create Account'}
                            </Button>
                        </form>

                        <p className="text-center text-sm text-muted-foreground">
                            Already registered?{' '}
                            <Link
                                href={route('login')}
                                className="font-medium text-amber-400 hover:underline"
                            >
                                Sign In
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </section>
        </JetGridLayout>
    );
}
