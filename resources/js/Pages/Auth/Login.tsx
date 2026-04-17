import BrutalCheckbox from '@/Components/BrutalCheckbox';
import InputError from '@/Components/InputError';
import BrutalLabel from '@/Components/BrutalLabel';
import BrutalButton from '@/Components/BrutalButton';
import BrutalTextInput from '@/Components/BrutalTextInput';
import AnimatedShapes from '@/Components/AnimatedShapes';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Zap } from 'lucide-react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Log in" />
            
            <div className="min-h-screen bg-brutal-cream flex flex-col lg:flex-row">
                {/* Hero Section - Left Side */}
                <div className="relative lg:w-1/2 bg-brutal-blue border-b-5 lg:border-b-0 lg:border-r-5 border-black overflow-hidden">
                    {/* Animated Shapes */}
                    <AnimatedShapes color="blue" />
                    
                    {/* Hero Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center min-h-[40vh] lg:min-h-screen px-8 py-12 lg:py-20">
                        {/* Logo/Icon */}
                        <div className="mb-8 border-6 border-black bg-brutal-yellow p-6 shadow-brutal-lg">
                            <Zap className="h-16 w-16 text-black" />
                        </div>
                        
                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase text-center mb-6 leading-tight">
                            BEAT THE<br />ENERGY GAP
                        </h1>
                        
                        {/* Tagline */}
                        <p className="text-lg sm:text-xl font-bold text-white text-center max-w-md mb-8">
                            Your wellness journey starts here
                        </p>
                        
                        {/* Decorative Badge */}
                        <div className="border-4 border-black bg-brutal-green px-6 py-3 shadow-brutal">
                            <p className="text-sm font-black text-black uppercase">
                                ⚡ Boost Productivity
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form Section - Right Side */}
                <div className="lg:w-1/2 flex items-center justify-center px-6 py-12 lg:py-20">
                    <div className="w-full max-w-md">
                        {/* Welcome Header */}
                        <div className="mb-8">
                            <h2 className="text-3xl sm:text-4xl font-black text-black uppercase mb-3">
                                WELCOME BACK!
                            </h2>
                            <p className="text-base font-bold text-black">
                                Log in to continue your wellness journey
                            </p>
                        </div>

                        {status && (
                            <div className="mb-6 border-4 border-black bg-brutal-green px-4 py-3 shadow-brutal">
                                <p className="text-sm font-bold text-black">
                                    ✓ {status}
                                </p>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            {/* Email Field */}
                            <div>
                                <BrutalLabel htmlFor="email" value="Email" />
                                <BrutalTextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    autoComplete="username"
                                    isFocused={true}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="your@email.com"
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            {/* Password Field */}
                            <div>
                                <BrutalLabel htmlFor="password" value="Password" />
                                <BrutalTextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                    showPasswordToggle={true}
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center">
                                <BrutalCheckbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData(
                                            'remember',
                                            (e.target.checked || false) as false,
                                        )
                                    }
                                />
                                <span className="ms-3 text-sm font-bold text-black uppercase">
                                    Remember me
                                </span>
                            </div>

                            {/* Submit Button */}
                            <BrutalButton
                                type="submit"
                                disabled={processing}
                                variant="primary"
                            >
                                {processing ? 'LOGGING IN...' : 'LOGIN'}
                            </BrutalButton>

                            {/* Links */}
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm font-bold text-black underline underline-offset-4 decoration-2 decoration-brutal-blue hover:decoration-brutal-green uppercase transition-colors"
                                    >
                                        Forgot Password?
                                    </Link>
                                )}
                                <Link
                                    href={route('register')}
                                    className="text-sm font-bold text-black underline underline-offset-4 decoration-2 decoration-brutal-orange hover:decoration-brutal-purple uppercase transition-colors"
                                >
                                    Create Account
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
