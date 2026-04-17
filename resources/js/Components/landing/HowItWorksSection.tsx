import { UserPlus, Settings, Zap, ArrowRight } from 'lucide-react';

export default function HowItWorksSection() {
    const steps = [
        {
            number: '1',
            icon: UserPlus,
            title: 'SIGN UP FREE',
            description: 'Create your account in 30 seconds. No credit card required.',
        },
        {
            number: '2',
            icon: Settings,
            title: 'SET YOUR RHYTHM',
            description: 'Choose your focus duration, break times, and preferences.',
        },
        {
            number: '3',
            icon: Zap,
            title: 'BEAT THE GAP',
            description: 'Track your sessions, take your breaks, and watch your energy soar.',
        },
    ];

    return (
        <section className="bg-brutal-cream border-b-5 border-black py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase mb-4">
                        3 STEPS TO BETTER WORKDAYS
                    </h2>
                    <p className="text-xl font-bold text-black">
                        It's brutally simple. Here's how it works:
                    </p>
                </div>
                
                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {steps.map((step, index) => (
                        <div key={index} className="relative">
                            {/* Step Card */}
                            <div className="border-4 border-black bg-white p-8 shadow-brutal text-center">
                                {/* Number Badge */}
                                <div className="inline-block border-4 border-black bg-brutal-yellow px-6 py-3 shadow-brutal mb-6">
                                    <span className="text-4xl font-black text-black">
                                        {step.number}
                                    </span>
                                </div>
                                
                                {/* Icon */}
                                <div className="mb-6">
                                    <step.icon className="h-12 w-12 text-black mx-auto" />
                                </div>
                                
                                {/* Title */}
                                <h3 className="text-xl font-black text-black uppercase mb-4">
                                    {step.title}
                                </h3>
                                
                                {/* Description */}
                                <p className="text-base font-bold text-black leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                            
                            {/* Arrow (desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                                    <ArrowRight className="h-8 w-8 text-black" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
