import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { Spinner } from '@/components/ui/spinner';
import { store as loginStore } from '@/routes/login';
import { request } from '@/routes/password';
import { store as registerStore } from '@/routes/register';
import { SharedData } from '@/types';
import { Form, Head, usePage } from '@inertiajs/react';
import { Checkbox } from '@radix-ui/react-checkbox';
import { useState } from 'react';

interface WelcomeProps {
    canRegister?: boolean;
    canResetPassword?: boolean;
    status?: string;
}

export default function Welcome({
    canRegister = true,
    canResetPassword = true,
    status,
}: WelcomeProps) {
    const { auth } = usePage<SharedData>().props;
    const [sheetOpen, setSheetOpen] = useState(false);
    const [sheetMode, setSheetMode] = useState('login'); // 'login' or 'register'
    // const auth = { user: null }; // Simulated for demo

    const openSheet = (mode: string) => {
        setSheetMode(mode);
        setSheetOpen(true);
    };

    return (
        <div className="relative flex min-h-screen flex-col items-center bg-transparent p-0 dark:bg-[#1b1b18]">
            <video
                className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
            >
                <source src="/videos/welcome.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className="pointer-events-none absolute inset-0 z-10 bg-black/25" />

            <div className="relative z-20 w-full">
                <Head title="Log in" />
                <header className="absolute top-4 right-4 z-30 w-auto text-sm">
                    <nav className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-md p-2">
                        {auth.user ? (
                            <button className="inline-block rounded-sm border border-white/20 px-4 py-1 text-sm leading-normal text-white hover:bg-white/5">
                                Dashboard
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => openSheet('login')}
                                    className="inline-block rounded-sm px-4 py-1 text-sm leading-normal text-white hover:bg-white/5"
                                >
                                    Log in
                                </button>
                                {canRegister && (
                                    <button
                                        onClick={() => openSheet('register')}
                                        className="inline-block rounded-sm px-4 py-1 text-sm leading-normal text-white hover:bg-white/5"
                                    >
                                        Register
                                    </button>
                                )}
                            </>
                        )}
                    </nav>
                </header>
            </div>

            <main className="flex w-full flex-1 items-center justify-center">
                <div className="text-center px-4">
                    <h1 className="mb-4 text-4xl font-semibold text-white">
                        Welcome to Infinite Graphics
                    </h1>
                    <p className="text-white/80">
                        Get started by logging in or creating an account
                    </p>
                </div>
            </main>

            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetContent className="w-[350px] overflow-y-auto sm:w-[540px]">
                    <SheetHeader>
                        <SheetTitle className="text-2xl">
                            {sheetMode === 'login'
                                ? 'Log in to your account'
                                : 'Create an account'}
                        </SheetTitle>
                        <SheetDescription>
                            {sheetMode === 'login'
                                ? 'Enter your email and password below to log in'
                                : 'Enter your details below to create your account'}
                        </SheetDescription>
                    </SheetHeader>

                    <div className="mt-8 px-3">
                        {sheetMode === 'login' ? (
                            <Form
                                {...loginStore.form()}
                                resetOnSuccess={['password']}
                                className="flex flex-col gap-6"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-6">
                                            <div className="grid gap-2">
                                                <Label htmlFor="email">
                                                    Email address
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    name="email"
                                                    required
                                                    autoFocus
                                                    tabIndex={1}
                                                    autoComplete="email"
                                                    placeholder="email@example.com"
                                                />
                                                <InputError
                                                    message={errors.email}
                                                />
                                            </div>

                                            <div className="grid gap-2">
                                                <div className="flex items-center">
                                                    <Label htmlFor="password">
                                                        Password
                                                    </Label>
                                                    {canResetPassword && (
                                                        <TextLink
                                                            href={request()}
                                                            className="ml-auto text-sm"
                                                            tabIndex={5}
                                                        >
                                                            Forgot password?
                                                        </TextLink>
                                                    )}
                                                </div>
                                                <Input
                                                    id="password"
                                                    type="password"
                                                    name="password"
                                                    required
                                                    tabIndex={2}
                                                    autoComplete="current-password"
                                                    placeholder="Password"
                                                />
                                                <InputError
                                                    message={errors.password}
                                                />
                                            </div>

                                            <div className="flex items-center space-x-3">
                                                <Checkbox
                                                    id="remember"
                                                    name="remember"
                                                    tabIndex={3}
                                                />
                                                <Label htmlFor="remember">
                                                    Remember me
                                                </Label>
                                            </div>

                                            <Button
                                                type="submit"
                                                className="mt-4 w-full"
                                                tabIndex={4}
                                                disabled={processing}
                                                data-test="login-button"
                                            >
                                                {processing && <Spinner />}
                                                Log in
                                            </Button>
                                        </div>

                                        {canRegister && (
                                            <div className="text-center text-sm text-muted-foreground">
                                                Don't have an account?{' '}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSheetMode('register')
                                                    }
                                                    className="font-medium text-[#1b1b18] hover:underline dark:text-[#EDEDEC]"
                                                    tabIndex={5}
                                                >
                                                    Sign up
                                                </button>
                                            </div>
                                        )}
                                    </>
                                )}
                            </Form>
                        ) : (
                            <Form
                                {...registerStore.form()}
                                resetOnSuccess={[
                                    'password',
                                    'password_confirmation',
                                ]}
                                disableWhileProcessing
                                className="flex flex-col gap-6"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-6">
                                            <div>
                                                <Label htmlFor="name">
                                                    Full Name
                                                </Label>
                                                <Input
                                                    id="name"
                                                    type="text"
                                                    required
                                                    autoFocus
                                                    tabIndex={1}
                                                    autoComplete="name"
                                                    name="name"
                                                    placeholder="Full name"
                                                />
                                            </div>
                                            <InputError
                                                message={errors.name}
                                                className="mt-2"
                                            />

                                            <div className="grid gap-2">
                                                <Label htmlFor="email">
                                                    Email address
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    required
                                                    tabIndex={2}
                                                    autoComplete="email"
                                                    name="email"
                                                    placeholder="email@example.com"
                                                />
                                                <InputError
                                                    message={errors.email}
                                                />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label htmlFor="password">
                                                    Password
                                                </Label>
                                                <Input
                                                    id="password"
                                                    type="password"
                                                    required
                                                    tabIndex={3}
                                                    autoComplete="new-password"
                                                    name="password"
                                                    placeholder="Password"
                                                />
                                                <InputError
                                                    message={errors.password}
                                                />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label htmlFor="password_confirmation">
                                                    Confirm password
                                                </Label>
                                                <Input
                                                    id="password_confirmation"
                                                    type="password"
                                                    required
                                                    tabIndex={4}
                                                    autoComplete="new-password"
                                                    name="password_confirmation"
                                                    placeholder="Confirm password"
                                                />
                                                <InputError
                                                    message={
                                                        errors.password_confirmation
                                                    }
                                                />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="company_name">
                                                    Company name
                                                </Label>
                                                <Input
                                                    id="company_name"
                                                    type="text"
                                                    required
                                                    tabIndex={4}
                                                    autoComplete="new-password"
                                                    name="company_name"
                                                    placeholder="Company name"
                                                />
                                                <InputError
                                                    message={
                                                        errors.password_confirmation
                                                    }
                                                />
                                            </div>

                                            <Button
                                                type="submit"
                                                className="mt-2 w-full"
                                                tabIndex={5}
                                                data-test="register-user-button"
                                            >
                                                {processing && <Spinner />}
                                                Create account
                                            </Button>
                                        </div>

                                        <div className="text-center text-sm text-muted-foreground">
                                            Already have an account?{' '}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSheetMode('login')
                                                }
                                                className="font-medium text-[#1b1b18] hover:underline dark:text-[#EDEDEC]"
                                                tabIndex={6}
                                            >
                                                Log in
                                            </button>
                                        </div>
                                    </>
                                )}
                            </Form>
                        )}

                        {status && sheetMode === 'login' && (
                            <div className="mt-4 text-center text-sm font-medium text-green-600">
                                {status}
                            </div>
                        )}
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    );
}
