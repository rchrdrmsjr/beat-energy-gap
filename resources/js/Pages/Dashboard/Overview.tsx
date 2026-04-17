import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ManilaClock from '@/Components/dashboard/ManilaClock';
import { Target, Timer, Coffee, Utensils, ArrowRight } from 'lucide-react';

export default function Overview() {
    const features = [
        {
            name: 'Focus',
            icon: Target,
            description: 'Daily focus reminders to start your day with intention',
            color: 'bg-brutal-green',
            href: route('dashboard.focus'),
        },
        {
            name: 'Pomodoro',
            icon: Timer,
            description: '25-minute focus sessions with built-in breaks',
            color: 'bg-brutal-blue',
            href: route('dashboard.pomodoro'),
        },
        {
            name: 'Break',
            icon: Coffee,
            description: 'Scheduled reminders to step away and recharge',
            color: 'bg-brutal-orange',
            href: route('dashboard.break'),
        },
        {
            name: 'Lunch',
            icon: Utensils,
            description: 'Random meal suggestions to break the routine',
            color: 'bg-brutal-purple',
            href: route('dashboard.lunch'),
        },
    ];

    return (
        <DashboardLayout currentPage="dashboard">
            <Head title="Dashboard" />

            {/* Welcome Section */}
            <div className="mb-8">
                <div className="flex items-start justify-between gap-4 mb-3">
                    <h1 className="text-4xl sm:text-5xl font-black text-black uppercase">
                        WELLNESS DASHBOARD
                    </h1>
                    <ManilaClock />
                </div>
                <p className="text-lg font-bold text-black">
                    Choose a feature to get started:
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <div className="border-4 border-black bg-brutal-blue p-6 shadow-brutal">
                    <p className="text-sm font-black uppercase text-white mb-2">
                        Sessions Today
                    </p>
                    <p className="text-5xl font-black text-white">0</p>
                </div>
                <div className="border-4 border-black bg-brutal-green p-6 shadow-brutal">
                    <p className="text-sm font-black uppercase text-black mb-2">
                        Focus Time
                    </p>
                    <p className="text-5xl font-black text-black">0m</p>
                </div>
                <div className="border-4 border-black bg-brutal-orange p-6 shadow-brutal">
                    <p className="text-sm font-black uppercase text-white mb-2">
                        Breaks Taken
                    </p>
                    <p className="text-5xl font-black text-white">0</p>
                </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                        <Link
                            key={feature.name}
                            href={feature.href}
                            className={`
                                border-5 border-black ${feature.color} p-8 shadow-brutal-lg
                                transition-all duration-100
                                hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]
                                group
                            `}
                        >
                            {/* Icon */}
                            <div className="mb-6">
                                <Icon className={`h-12 w-12 ${
                                    feature.color === 'bg-brutal-green' 
                                    ? 'text-black' 
                                    : 'text-white'
                                }`} />
                            </div>

                            {/* Title */}
                            <h3 className={`text-2xl font-black uppercase mb-3 ${
                                feature.color === 'bg-brutal-green' 
                                ? 'text-black' 
                                : 'text-white'
                            }`}>
                                {feature.name}
                            </h3>

                            {/* Description */}
                            <p className={`text-base font-bold mb-4 leading-relaxed ${
                                feature.color === 'bg-brutal-green' 
                                ? 'text-black' 
                                : 'text-white'
                            }`}>
                                {feature.description}
                            </p>

                            {/* Arrow */}
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-black uppercase ${
                                    feature.color === 'bg-brutal-green' 
                                    ? 'text-black' 
                                    : 'text-white'
                                }`}>
                                    Open
                                </span>
                                <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${
                                    feature.color === 'bg-brutal-green' 
                                    ? 'text-black' 
                                    : 'text-white'
                                }`} />
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Quick Tip */}
            <div className="mt-8 border-4 border-black bg-brutal-yellow p-6 shadow-brutal">
                <p className="text-sm font-black uppercase text-black mb-2">
                    💡 Pro Tip
                </p>
                <p className="text-base font-bold text-black">
                    Start with a Pomodoro session to build momentum, then take regular breaks to maintain your energy throughout the day.
                </p>
            </div>
        </DashboardLayout>
    );
}
