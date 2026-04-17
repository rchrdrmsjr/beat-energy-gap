import { Link } from '@inertiajs/react';
import { Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function LandingNav() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
                isScrolled
                    ? 'bg-white border-b-5 border-black shadow-brutal'
                    : 'bg-transparent'
            }`}
        >
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-3 group"
                    >
                        <div className={`border-4 border-black p-2 shadow-brutal transition-all duration-100 group-hover:shadow-brutal-hover group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] ${
                            isScrolled ? 'bg-brutal-yellow' : 'bg-brutal-green'
                        }`}>
                            <Zap className="h-6 w-6 text-black" />
                        </div>
                        <span className={`text-xl font-black uppercase ${
                            isScrolled ? 'text-black' : 'text-white'
                        }`}>
                            Beat Energy Gap
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <a
                            href="#features"
                            className={`text-sm font-black uppercase transition-colors ${
                                isScrolled
                                    ? 'text-black hover:text-brutal-blue'
                                    : 'text-white hover:text-brutal-yellow'
                            }`}
                        >
                            Features
                        </a>
                        <a
                            href="#how-it-works"
                            className={`text-sm font-black uppercase transition-colors ${
                                isScrolled
                                    ? 'text-black hover:text-brutal-blue'
                                    : 'text-white hover:text-brutal-yellow'
                            }`}
                        >
                            How It Works
                        </a>
                        <a
                            href="#testimonials"
                            className={`text-sm font-black uppercase transition-colors ${
                                isScrolled
                                    ? 'text-black hover:text-brutal-blue'
                                    : 'text-white hover:text-brutal-yellow'
                            }`}
                        >
                            Testimonials
                        </a>
                        <Link
                            href={route('login')}
                            className={`text-sm font-black uppercase transition-colors ${
                                isScrolled
                                    ? 'text-black hover:text-brutal-blue'
                                    : 'text-white hover:text-brutal-yellow'
                            }`}
                        >
                            Login
                        </Link>
                        <Link
                            href={route('register')}
                            className="border-4 border-black rounded-none bg-brutal-blue text-white font-black uppercase px-6 py-3 text-sm shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-brutal-active active:translate-x-[2px] active:translate-y-[2px]"
                        >
                            Sign Up Free
                        </Link>
                    </div>

                    {/* Mobile CTA */}
                    <div className="md:hidden">
                        <Link
                            href={route('register')}
                            className="border-3 border-black rounded-none bg-brutal-blue text-white font-black uppercase px-4 py-2 text-xs shadow-brutal"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
