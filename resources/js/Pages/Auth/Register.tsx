import InputError from '@/Components/InputError';
import BrutalLabel from '@/Components/BrutalLabel';
import BrutalButton from '@/Components/BrutalButton';
import BrutalTextInput from '@/Components/BrutalTextInput';
import AnimatedShapes from '@/Components/AnimatedShapes';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Sparkles } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register" />
            
            <div className="min-h-screen bg-brutal-cream">
                {/* Hero Banner - Top */}
                <div className="relative bg-brutal-green border-b-5 border-black overflow-hidden">
                    {/* Animated Shapes */}
                    <div className="absolute inset-0">
                        <AnimatedShapes color="green" />
                    </div>
                    
                    {/* Banner Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 sm:py-16">
                        {/* Icon */}
                        <div className="mb-6 border-6 border-black bg-brutal-blue p-4 shadow-brutal-lg">
                            <Sparkles className="h-12 w-12 text-white" />
                        </div>
                        
                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase text-center mb-4 leading-tight">
                            JOIN THE<br className="sm:hidden" /> REVOLUTION
                        </h1>
                        
                        {/* Tagline */}
                        <p className="text-base sm:text-lg font-bold text-black text-center max-w-2xl">
                            Transform your workday wellness and boost productivity
                        </p>
                    </div>
                </div>

                {/* Form Section - Centered */}
                <div className="flex items-center justify-center px-6 py-12 lg:py-16">
                    <div className="w-full max-w-md">
                        {/* Form Header */}
                        <div className="mb-8 text-center">
                            <h2 className="text-3xl sm:text-4xl font-black text-black uppercase mb-3">
                                CREATE ACCOUNT
                            </h2>
                            <p className="text-base font-bold text-black">
                                Start your wellness journey today
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            {/* Name Field */}
                            <div>
                                <BrutalLabel htmlFor="name" value="Name" />
                                <BrutalTextInput
                                    id="name"
                                    name="name"
                                    value={data.name}
                                    autoComplete="name"
                                    isFocused={true}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    placeholder="Your full name"
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            {/* Email Field */}
                            <div>
                                <BrutalLabel htmlFor="email" value="Email" />
                                <BrutalTextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    autoComplete="username"
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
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
                                    autoComplete="new-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    required
                                    placeholder="••••••••"
                                    showPasswordToggle={true}
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            {/* Confirm Password Field */}
                            <div>
                                <BrutalLabel
                                    htmlFor="password_confirmation"
                                    value="Confirm Password"
                                />
                                <BrutalTextInput
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    autoComplete="new-password"
                                    onChange={(e) =>
                                        setData('password_confirmation', e.target.value)
                                    }
                                    required
                                    placeholder="••••••••"
                                    showPasswordToggle={true}
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                    className="mt-2"
                                />
                            </div>

                            {/* Submit Button */}
                            <BrutalButton
                                type="submit"
                                disabled={processing}
                                className="bg-brutal-green text-black hover:bg-brutal-green"
                            >
                                {processing ? 'CREATING ACCOUNT...' : 'REGISTER'}
                            </BrutalButton>

                            {/* Login Link */}
                            <div className="text-center pt-4">
                                <p className="text-sm font-bold text-black mb-2">
                                    ALREADY HAVE AN ACCOUNT?
                                </p>
                                <Link
                                    href={route('login')}
                                    className="text-base font-black text-black underline underline-offset-4 decoration-4 decoration-brutal-blue hover:decoration-brutal-purple uppercase transition-colors"
                                >
                                    LOGIN HERE
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
