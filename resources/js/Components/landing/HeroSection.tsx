import { Link } from '@inertiajs/react';
import { Zap, ArrowDown } from 'lucide-react';
import AnimatedShapes from '@/Components/AnimatedShapes';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen bg-brutal-blue border-b-5 border-black overflow-hidden">
            {/* Animated Shapes */}
            <AnimatedShapes color="blue" />
            
            {/* Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text Content */}
                    <div>
                        {/* Badge */}
                        <div className="inline-block mb-8 border-4 border-black bg-brutal-yellow px-4 py-2 shadow-brutal">
                            <p className="text-sm font-black text-black uppercase">
                                ⚡ #1 Wellness Dashboard
                            </p>
                        </div>
                        
                        {/* Headline */}
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white uppercase leading-tight mb-6">
                            STOP BURNING OUT.<br />
                            START CRUSHING IT.
                        </h1>
                        
                        {/* Subheadline */}
                        <p className="text-xl sm:text-2xl font-bold text-white mb-8 leading-relaxed">
                            Track your focus, time your breaks, and boost your energy—all in one brutal dashboard that actually works.
                        </p>
                        
                        {/* CTA Button */}
                        <Link
                            href={route('register')}
                            className="inline-block w-full sm:w-auto border-5 border-black rounded-none bg-brutal-green text-black font-black uppercase px-8 py-5 text-xl shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-brutal-active active:translate-x-[2px] active:translate-y-[2px] text-center"
                        >
                            START YOUR FREE TRIAL
                        </Link>
                        
                        {/* Supporting Text */}
                        <p className="mt-4 text-sm font-bold text-white">
                            ✓ No credit card  ✓ No BS  ✓ Just better workdays
                        </p>
                    </div>
                    
                    {/* Right: Visual */}
                    <div className="hidden lg:block">
                        <div className="border-6 border-black bg-white p-8 shadow-brutal-xl">
                            {/* Stretching Illustration */}
                            <div className="aspect-square bg-brutal-cream border-4 border-black flex items-center justify-center overflow-hidden">
                                <img 
                                    src="/images/stretching.png" 
                                    alt="Person stretching - wellness illustration" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <ArrowDown className="h-8 w-8 text-white" />
            </div>
        </section>
    );
}
