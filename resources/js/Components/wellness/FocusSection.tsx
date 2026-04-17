import { Sparkles } from 'lucide-react';
import { focusMessages } from '@/lib/wellness-data';

export default function FocusSection() {
    // Get daily message based on current date
    // Same message will be shown all day
    const getDailyMessage = () => {
        const today = new Date().toDateString();
        // Create a simple hash from the date string
        const hash = today
            .split('')
            .reduce((acc, char) => acc + char.charCodeAt(0), 0);
        return focusMessages[hash % focusMessages.length];
    };

    const dailyMessage = getDailyMessage();

    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center space-y-4 px-4 text-center">
            <div className="border-4 border-black rounded-none bg-wellness-green p-4 shadow-brutal">
                <Sparkles className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-lg font-black text-black uppercase sm:text-xl">
                DAILY FOCUS REMINDER
            </h3>
            <p className="max-w-md text-sm font-bold text-black sm:text-base">
                YOUR DAILY MOTIVATION TO STAY FOCUSED
            </p>
            <div className="mt-4 w-full max-w-md border-4 border-black rounded-none bg-wellness-green px-6 py-4 shadow-brutal">
                <p className="text-sm font-black text-black sm:text-base">
                    "{dailyMessage}"
                </p>
            </div>
            <p className="mt-2 text-xs font-black text-black uppercase">
                💡 CHANGES DAILY
            </p>
        </div>
    );
}
