import { Link } from '@inertiajs/react';
import { LayoutDashboard, Target, Timer, Coffee, Utensils, X, Zap } from 'lucide-react';

interface SidebarProps {
    currentPage: string;
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ currentPage, isOpen, onClose }: SidebarProps) {
    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, href: route('dashboard'), color: 'bg-brutal-yellow' },
        { name: 'Focus', icon: Target, href: route('dashboard.focus'), color: 'bg-brutal-green' },
        { name: 'Pomodoro', icon: Timer, href: route('dashboard.pomodoro'), color: 'bg-brutal-blue' },
        { name: 'Break', icon: Coffee, href: route('dashboard.break'), color: 'bg-brutal-orange' },
        { name: 'Lunch', icon: Utensils, href: route('dashboard.lunch'), color: 'bg-brutal-purple' },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Logo Section (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 p-4 border-b-5 border-black">
                <div className="border-4 border-black bg-brutal-yellow p-2 shadow-brutal">
                    <Zap className="h-6 w-6 text-black" />
                </div>
                <span className="text-base font-black uppercase text-black">
                    Beat Energy Gap
                </span>
            </div>

            {/* Mobile Close Button */}
            <div className="lg:hidden flex justify-end p-4 border-b-3 border-black">
                <button
                    onClick={onClose}
                    className="border-3 border-black bg-white p-2 hover:bg-brutal-yellow transition-colors"
                >
                    <X className="h-6 w-6 text-black" />
                </button>
            </div>

            {/* Navigation Items */}
            <nav className="p-4 space-y-2 flex-1">
                {navItems.map((item) => {
                    const isActive = currentPage === item.name.toLowerCase();
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`
                                flex items-center gap-3 px-4 py-3 font-black uppercase text-sm
                                transition-all duration-100
                                ${isActive
                                    ? `border-4 border-black ${item.color} text-black shadow-brutal`
                                    : 'border-3 border-black bg-white text-black shadow-brutal-sm hover:bg-brutal-yellow hover:shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px]'
                                }
                            `}
                            onClick={() => onClose()}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Stats Section */}
            <div className="p-4">
                <div className="border-3 border-black bg-brutal-cream p-4 shadow-brutal">
                    <p className="text-xs font-black uppercase text-black mb-2">
                        Today's Stats
                    </p>
                    <div className="space-y-1">
                        <p className="text-sm font-bold text-black">
                            🎯 Sessions: <span className="font-black">0</span>
                        </p>
                        <p className="text-sm font-bold text-black">
                            ⏱️ Focus Time: <span className="font-black">0m</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Powered By Section */}
            <div className="p-4 border-t-3 border-black">
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-bold text-black uppercase">
                        Powered by
                    </span>
                    <img 
                        src="/images/socia.jpg" 
                        alt="Socia Logo" 
                        className="h-10 w-10 object-cover rounded-full"
                    />
                </div>
            </div>
        </div>
    );
}
