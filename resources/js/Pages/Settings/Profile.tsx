import { type FormEvent } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JetGridLayout } from '@/layouts/JetGridLayout';
import type { SharedProps } from '@/types';

export default function Profile() {
    const { auth } = usePage<SharedProps>().props;
    const user = auth.user;

    const profileForm = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        organization: user?.organization ?? '',
        clearance_level: user?.clearance_level ?? 'Tier-1 Commercial',
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitProfile = (e: FormEvent) => {
        e.preventDefault();
        profileForm.patch(route('profile.update'));
    };

    const submitPassword = (e: FormEvent) => {
        e.preventDefault();
        passwordForm.put(route('profile.password'), {
            onSuccess: () => passwordForm.reset(),
        });
    };

    return (
        <JetGridLayout>
            <Head title="Operator Profile" />

            <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-5">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                            Identity &amp; Clearance
                        </span>
                        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
                            Operator Profile
                        </h1>
                    </div>
                    <Badge variant={user?.is_admin ? 'amber' : 'tactical'}>
                        {user?.clearance_level}
                    </Badge>
                </div>

                <Tabs defaultValue="profile" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="profile">Profile Details</TabsTrigger>
                        <TabsTrigger value="security">Password &amp; Security</TabsTrigger>
                    </TabsList>

                    <TabsContent value="profile">
                        <Card className="border-border/80 bg-card/85">
                            <CardHeader>
                                <CardTitle className="font-display text-xl">
                                    Organization &amp; Contact Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitProfile} className="space-y-4">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <Input
                                                id="name"
                                                value={profileForm.data.name}
                                                onChange={(e) =>
                                                    profileForm.setData('name', e.target.value)
                                                }
                                            />
                                            {profileForm.errors.name && (
                                                <p className="text-xs text-destructive">
                                                    {profileForm.errors.name}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="email">Official Email</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={profileForm.data.email}
                                                onChange={(e) =>
                                                    profileForm.setData('email', e.target.value)
                                                }
                                            />
                                            {profileForm.errors.email && (
                                                <p className="text-xs text-destructive">
                                                    {profileForm.errors.email}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="organization">Organization</Label>
                                            <Input
                                                id="organization"
                                                value={profileForm.data.organization}
                                                onChange={(e) =>
                                                    profileForm.setData(
                                                        'organization',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="clearance_level">
                                                Clearance Tier
                                            </Label>
                                            <Input
                                                id="clearance_level"
                                                value={profileForm.data.clearance_level}
                                                onChange={(e) =>
                                                    profileForm.setData(
                                                        'clearance_level',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>

                                    <Button type="submit" disabled={profileForm.processing}>
                                        Save Profile
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="security">
                        <Card className="border-border/80 bg-card/85">
                            <CardHeader>
                                <CardTitle className="font-display text-xl">
                                    Update Access Password
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitPassword} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="current_password">Current Password</Label>
                                        <Input
                                            id="current_password"
                                            type="password"
                                            value={passwordForm.data.current_password}
                                            onChange={(e) =>
                                                passwordForm.setData(
                                                    'current_password',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {passwordForm.errors.current_password && (
                                            <p className="text-xs text-destructive">
                                                {passwordForm.errors.current_password}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="new_password">New Password</Label>
                                            <Input
                                                id="new_password"
                                                type="password"
                                                value={passwordForm.data.password}
                                                onChange={(e) =>
                                                    passwordForm.setData('password', e.target.value)
                                                }
                                            />
                                            {passwordForm.errors.password && (
                                                <p className="text-xs text-destructive">
                                                    {passwordForm.errors.password}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="password_confirmation">
                                                Confirm New Password
                                            </Label>
                                            <Input
                                                id="password_confirmation"
                                                type="password"
                                                value={passwordForm.data.password_confirmation}
                                                onChange={(e) =>
                                                    passwordForm.setData(
                                                        'password_confirmation',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>

                                    <Button type="submit" disabled={passwordForm.processing}>
                                        Update Password
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </section>
        </JetGridLayout>
    );
}
