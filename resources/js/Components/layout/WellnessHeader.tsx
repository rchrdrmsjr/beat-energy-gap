import { usePage } from '@inertiajs/react';

export default function WellnessHeader() {
    const user = usePage().props.auth.user;

    // Get current time for greeting
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    // Format current date
    const formatDate = () => {
        const options: Intl.DateTimeFormatOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        };
        return new Date().toLocaleDateString('en-US', options);
    };

    return (
        <div className="mb-6 sm:mb-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-black text-black uppercase sm:text-3xl">
                        {getGreeting()},{' '}
                        <span className="text-wellness-green">
                            {user.name.split(' ')[0]}
                        </span>
                    </h1>
                    <p className="mt-1 text-sm font-bold text-black sm:text-base">
                        {formatDate()}
                    </p>
                </div>
                <div className="mt-2 flex items-center gap-2 sm:mt-0">
                    <div className="border-4 border-black rounded-none bg-brutal-yellow px-4 py-2 shadow-brutal">
                        <p className="text-xs font-black text-black uppercase sm:text-sm">
                            WELLNESS DASHBOARD
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
