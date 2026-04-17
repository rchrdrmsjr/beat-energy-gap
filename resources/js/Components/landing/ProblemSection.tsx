import { Zap, Flame, Clock, Utensils } from 'lucide-react';

export default function ProblemSection() {
    const problems = [
        {
            icon: Zap,
            title: '3PM ENERGY CRASH',
            description: 'You start strong but by mid-afternoon, you\'re running on fumes and caffeine.',
            color: 'bg-brutal-orange',
        },
        {
            icon: Flame,
            title: 'BURNOUT CREEPING IN',
            description: 'You work hard but feel like you\'re always behind. Weekends aren\'t enough to recover.',
            color: 'bg-brutal-purple',
        },
        {
            icon: Clock,
            title: 'TIME SLIPPING AWAY',
            description: 'Hours disappear into meetings and distractions. You wonder where your day went.',
            color: 'bg-brutal-blue',
        },
        {
            icon: Utensils,
            title: 'SKIPPING BREAKS & MEALS',
            description: 'You eat lunch at your desk (again) and forget to stretch. Your body pays the price.',
            color: 'bg-brutal-green',
        },
    ];

    return (
        <section className="bg-brutal-cream border-b-5 border-black py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase mb-4">
                        SOUND FAMILIAR?
                    </h2>
                    <p className="text-xl font-bold text-black">
                        You're not alone. Here's what we hear every day:
                    </p>
                </div>
                
                {/* Problem Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {problems.map((problem, index) => (
                        <div
                            key={index}
                            className="border-4 border-black bg-white p-6 shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                        >
                            {/* Icon */}
                            <div className={`inline-block border-4 border-black ${problem.color} p-4 shadow-brutal mb-4`}>
                                <problem.icon className="h-8 w-8 text-black" />
                            </div>
                            
                            {/* Title */}
                            <h3 className="text-xl font-black text-black uppercase mb-3">
                                {problem.title}
                            </h3>
                            
                            {/* Description */}
                            <p className="text-base font-bold text-black leading-relaxed">
                                {problem.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
