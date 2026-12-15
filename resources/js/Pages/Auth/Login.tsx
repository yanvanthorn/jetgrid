import { type FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Crosshair, Lock } from 'lucide-react';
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
import { JetGridLayout } from '@/layouts/JetGridLayout';

export default function Login() {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(route('login'));
    };

    const fillDemo = (email: string) => {
        form.setData({
            email,
            password: 'password',
            remember: true,
        });
    };

    return (
        <JetGridLayout>
            <Head title="Sign In" />

            <section className="mx-auto flex max-w-md flex-col justify-center px-4 py-14 sm:px-6">
                <Card className="border-amber-500/25 bg-card/90 shadow-xl">
                    <CardHeader className="space-y-2 text-center">
                        <div className="mx-auto flex size-11 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400">
                            <Crosshair className="size-6" />
                        </div>
                        <CardTitle className="font-display text-2xl">
                            JetGrid Command Sign In
                        </CardTitle>
                        <CardDescription>
                            Authenticate to submit procurement orders and track fleet dispatches.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Official Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={form.data.email}
                                    onChange={(e) => form.setData('email', e.target.value)}
                                    autoComplete="email"
                                    placeholder="procurement@jetgrid.io"
                                />
                                {form.errors.email && (
                                    <p className="text-xs text-destructive">
                                        {form.errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={form.data.password}
                                    onChange={(e) => form.setData('password', e.target.value)}
                                    autoComplete="current-password"
                                />
                                {form.errors.password && (
                                    <p className="text-xs text-destructive">
                                        {form.errors.password}
                                    </p>
                                )}
                            </div>

                            <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.remember}
                                    onChange={(e) => form.setData('remember', e.target.checked)}
                                    className="rounded border-border bg-background accent-amber-500"
                                />
                                Keep command session active
                            </label>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={form.processing}
                            >
                                <Lock className="size-4" />
                                {form.processing ? 'Authenticating...' : 'Sign In'}
                            </Button>
                        </form>

                        {/* Quick Demo Credentials */}
                        <div className="space-y-2 rounded-lg border border-border/80 bg-background/60 p-3.5 text-xs">
                            <div className="font-mono uppercase tracking-wider text-muted-foreground">
                                Seeded Sandbox Accounts (Password: password)
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => fillDemo('procurement@jetgrid.io')}
                                >
                                    Fill Buyer
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => fillDemo('commander@jetgrid.io')}
                                >
                                    Fill Admin
                                </Button>
                            </div>
                        </div>

                        <p className="text-center text-sm text-muted-foreground">
                            Need clearance access?{' '}
                            <Link
                                href={route('register')}
                                className="font-medium text-amber-400 hover:underline"
                            >
                                Register Entity
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </section>
        </JetGridLayout>
    );
}
