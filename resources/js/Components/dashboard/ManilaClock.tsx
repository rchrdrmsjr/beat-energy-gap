import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function ManilaClock() {
    const [time, setTime] = useState('');
    const [date, setDate] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const manilaTime = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Manila',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
            }).format(now);

            const manilaDate = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Manila',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            }).format(now);

            setTime(manilaTime);
            setDate(manilaDate);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="border-3 border-black bg-white p-3 shadow-brutal">
            <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-black" />
                <span className="text-xs font-black uppercase text-black">
                    Manila Time
                </span>
            </div>
            <div className="text-lg font-black text-black">
                {time}
            </div>
            <div className="text-xs font-bold text-black/60">
                {date}
            </div>
        </div>
    );
}
