import { Target, Timer, Coffee, Sparkles } from 'lucide-react';

export default function SolutionSection() {
    const features = [
        {
            icon: Target,
            title: 'DAILY FOCUS REMINDERS',
            benefit: 'Start each day with intention',
            description: 'Get a fresh focus message every morning. Set your priorities before the chaos begins.',
            color: 'bg-brutal-green',
        },
        {
            icon: Timer,
            title: 'POMODORO TIMER',
            benefit: 'Work smarter, not longer',
            description: '25-minute focus sessions with built-in breaks. Track your productivity without burning out.',
            color: 'bg-brutal-blue',
        },
        {
            icon: Coffee,
            title: 'BREAK REMINDERS',
            benefit: 'Actually take breaks',
            description: 'Scheduled reminders to step away, stretch, and recharge. Your body will thank you.',
            color: 'bg-brutal-orange',
        },
        {
            icon: Sparkles,
            title: 'LUNCH SUGGESTIONS',
            benefit: 'Eat better, feel better',
            description: 'Random meal ideas to break the routine. No more sad desk lunches.',
            color: 'bg-brutal-purple',
        },
    ];

    return (
        <section className="bg-white border-b-5 border-black py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase mb-4">
                        HERE'S HOW WE FIX IT
                    </h2>
                    <p className="text-xl font-bold text-black">
                        Four powerful features. One brutal dashboard.
                    </p>
                </div>
                
                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`border-5 border-black ${feature.color} p-8 shadow-brutal-lg transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px] hover:rotate-1`}
                        >
                            {/* Icon */}
                            <div className="mb-6">
                                <feature.icon className={`h-12 w-12 ${
                                    feature.color === 'bg-brutal-green' || feature.color === 'bg-brutal-purple' 
                                    ? 'text-white' 
                                    : 'text-white'
                                }`} />
                            </div>
                            
                            {/* Title */}
                            <h3 className={`text-2xl font-black uppercase mb-2 ${
                                feature.color === 'bg-brutal-green' 
                                ? 'text-black' 
                                : 'text-white'
                            }`}>
                                {feature.title}
                            </h3>
                            
                            {/* Benefit */}
                            <p className={`text-lg font-black uppercase mb-4 ${
                                feature.color === 'bg-brutal-green' 
                                ? 'text-black' 
                                : 'text-white'
                            }`}>
                                → {feature.benefit}
                            </p>
                            
                            {/* Description */}
                            <p className={`text-base font-bold leading-relaxed ${
                                feature.color === 'bg-brutal-green' 
                                ? 'text-black' 
                                : 'text-white'
                            }`}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
