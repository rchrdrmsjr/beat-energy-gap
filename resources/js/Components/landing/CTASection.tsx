import { Link } from '@inertiajs/react';
import { Check } from 'lucide-react';
import AnimatedShapes from '@/Components/AnimatedShapes';

export default function CTASection() {
    return (
        <section className="relative bg-brutal-green border-b-5 border-black py-16 sm:py-24 overflow-hidden">
            {/* Animated Shapes */}
            <AnimatedShapes color="green" />
            
            {/* Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                {/* Heading */}
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase mb-6">
                    READY TO BEAT<br />THE ENERGY GAP?
                </h2>
                
                {/* Subheading */}
                <p className="text-xl sm:text-2xl font-bold text-black mb-8">
                    Start free. No credit card. Cancel anytime.
                </p>
                
                {/* Benefits */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10">
                    <div className="flex items-center gap-2">
                        <Check className="h-6 w-6 text-black" />
                        <span className="text-base font-black text-black uppercase">
                            Free Forever
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="h-6 w-6 text-black" />
                        <span className="text-base font-black text-black uppercase">
                            No Credit Card
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="h-6 w-6 text-black" />
                        <span className="text-base font-black text-black uppercase">
                            Cancel Anytime
                        </span>
                    </div>
                </div>
                
                {/* CTA Button */}
                <Link
                    href={route('register')}
                    className="inline-block w-full sm:w-auto border-5 border-black rounded-none bg-brutal-blue text-white font-black uppercase px-12 py-6 text-2xl shadow-brutal-xl transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-brutal-active active:translate-x-[2px] active:translate-y-[2px]"
                >
                    START YOUR FREE TRIAL
                </Link>
                
                {/* Supporting Text */}
                <p className="mt-6 text-sm font-bold text-black">
                    Join 10,000+ people beating the energy gap
                </p>
            </div>
        </section>
    );
}
