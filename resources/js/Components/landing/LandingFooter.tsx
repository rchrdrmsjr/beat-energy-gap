import { Link } from '@inertiajs/react';
import { Zap, Heart } from 'lucide-react';

export default function LandingFooter() {
    return (
        <footer className="bg-black text-white py-12">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="border-4 border-white bg-brutal-yellow p-2 shadow-brutal">
                                <Zap className="h-6 w-6 text-black" />
                            </div>
                            <span className="text-xl font-black uppercase text-white">
                                Beat Energy Gap
                            </span>
                        </div>
                        <p className="text-sm font-bold text-white/80 max-w-md">
                            The brutal wellness dashboard that helps you beat burnout, boost energy, and crush your workday.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className="text-sm font-black uppercase text-white mb-4">
                            Product
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#features" className="text-sm font-bold text-white/80 hover:text-brutal-green transition-colors">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a href="#how-it-works" className="text-sm font-bold text-white/80 hover:text-brutal-green transition-colors">
                                    How It Works
                                </a>
                            </li>
                            <li>
                                <a href="#testimonials" className="text-sm font-bold text-white/80 hover:text-brutal-green transition-colors">
                                    Testimonials
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Account Links */}
                    <div>
                        <h3 className="text-sm font-black uppercase text-white mb-4">
                            Account
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href={route('login')} className="text-sm font-bold text-white/80 hover:text-brutal-blue transition-colors">
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link href={route('register')} className="text-sm font-bold text-white/80 hover:text-brutal-blue transition-colors">
                                    Sign Up
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t-3 border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm font-bold text-white/60">
                        © 2026 Beat Energy Gap. All rights reserved.
                    </p>
                    
                    {/* Partnership Section */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="border-3 border-white bg-brutal-yellow p-1.5 shadow-brutal">
                                <Zap className="h-5 w-5 text-black" />
                            </div>
                            <span className="text-sm font-black uppercase text-white">
                                Beat Energy Gap
                            </span>
                        </div>
                        <span className="text-white/60 font-bold">×</span>
                        <img 
                            src="/images/socia.jpg" 
                            alt="Socia Logo" 
                            className="h-10 w-10 object-cover rounded-full"
                        />
                    </div>
                    
                    <p className="text-sm font-bold text-white/60 flex items-center gap-2">
                        Built with <Heart className="h-4 w-4 text-brutal-orange fill-brutal-orange" /> for better workdays
                    </p>
                </div>
            </div>
        </footer>
    );
}
