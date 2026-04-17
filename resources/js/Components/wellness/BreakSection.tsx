import { Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

interface BreakTimeSettings {
    enabled: boolean;
    time: string;
    timezone: string;
}

export default function BreakSection() {
    const [isBreakDone, setIsBreakDone] = useState(false);
    const [breakSettings, setBreakSettings] = useState<BreakTimeSettings>({
        enabled: true,
        time: '15:00', // Default 3 PM
        timezone: 'Asia/Manila',
    });

    // Load break settings from localStorage
    useEffect(() => {
        const loadSettings = () => {
            const saved = localStorage.getItem('breaktimeSettings');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    setBreakSettings(parsed);
                } catch (e) {
                    console.error('Failed to parse break settings:', e);
                }
            }
        };

        // Load initially
        loadSettings();

        // Listen for localStorage changes (when user saves settings)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'breaktimeSettings') {
                loadSettings();
            }
        };

        // Listen for custom event (for same-tab updates)
        const handleSettingsUpdate = () => {
            loadSettings();
        };

        window.addEventListener('storage', handleStorageChange);
        window.addEventListener('breakSettingsUpdated', handleSettingsUpdate);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('breakSettingsUpdated', handleSettingsUpdate);
        };
    }, []);

    // Calculate next break time based on settings
    const getNextBreakTime = () => {
        if (!breakSettings.enabled) {
            return null; // No break scheduled if disabled
        }

        const now = new Date();
        const [hours, minutes] = breakSettings.time.split(':').map(Number);
        
        const nextBreak = new Date();
        nextBreak.setHours(hours, minutes, 0, 0);
        
        // If time has passed today, set for tomorrow
        if (nextBreak <= now) {
            nextBreak.setDate(nextBreak.getDate() + 1);
        }
        
        return nextBreak;
    };

    // Format break time for display (12-hour format)
    const formatBreakTime = (date: Date | null) => {
        if (!date) return 'Disabled';
        
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    // Handle mark as done
    const handleMarkDone = () => {
        setIsBreakDone(true);
        
        // Reset done status after 3 seconds
        setTimeout(() => {
            setIsBreakDone(false);
        }, 3000);
    };

    // Handle snooze (add 15 minutes to current break time)
    const handleSnooze = () => {
        const currentBreak = getNextBreakTime();
        if (currentBreak) {
            const [hours, minutes] = breakSettings.time.split(':').map(Number);
            const newMinutes = minutes + 15;
            const newHours = hours + Math.floor(newMinutes / 60);
            const finalMinutes = newMinutes % 60;
            const finalHours = newHours % 24;
            
            const newTime = `${finalHours.toString().padStart(2, '0')}:${finalMinutes.toString().padStart(2, '0')}`;
            
            // Update settings temporarily (just for display)
            const newSettings = { ...breakSettings, time: newTime };
            setBreakSettings(newSettings);
            
            // Optionally save to localStorage
            localStorage.setItem('breaktimeSettings', JSON.stringify(newSettings));
            window.dispatchEvent(new Event('breakSettingsUpdated'));
        }
    };

    const nextBreakTime = getNextBreakTime();

    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center space-y-6 px-4">
            {/* Break Icon */}
            <div className={`border-4 border-black p-4 shadow-brutal transition-colors ${
                isBreakDone ? 'bg-brutal-green' : 'bg-brutal-orange'
            }`}>
                {isBreakDone ? (
                    <CheckCircle className="h-8 w-8 text-black" />
                ) : (
                    <Clock className="h-8 w-8 text-white" />
                )}
            </div>

            {/* Break Info */}
            <div className="text-center">
                <h3 className="text-lg font-black text-black uppercase sm:text-xl">
                    {isBreakDone ? 'BREAK COMPLETED!' : 'NEXT BREAK REMINDER'}
                </h3>
                <p className="mt-2 text-sm font-bold text-black">
                    {isBreakDone 
                        ? 'GREAT JOB TAKING CARE OF YOURSELF!' 
                        : breakSettings.enabled 
                            ? 'YOUR NEXT SCHEDULED BREAK IS AT'
                            : 'BREAK REMINDERS ARE DISABLED'
                    }
                </p>
                <div className={`mt-3 border-5 border-black rounded-none px-6 py-3 text-2xl font-black sm:text-3xl shadow-brutal transition-colors ${
                    isBreakDone 
                        ? 'bg-brutal-green text-black' 
                        : !breakSettings.enabled
                            ? 'bg-brutal-gray text-black'
                            : 'bg-brutal-orange text-white'
                }`}>
                    {formatBreakTime(nextBreakTime)}
                </div>
            </div>

            {/* Break Actions */}
            <div className="flex w-full max-w-sm flex-col gap-3 sm:flex-row">
                <Button
                    variant="default"
                    onClick={handleMarkDone}
                    disabled={isBreakDone || !breakSettings.enabled}
                    className="w-full border-4 border-black rounded-none bg-brutal-orange text-white font-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active disabled:opacity-50 sm:w-auto"
                >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    MARK AS DONE
                </Button>
                <Button
                    variant="outline"
                    onClick={handleSnooze}
                    disabled={isBreakDone || !breakSettings.enabled}
                    className="w-full border-4 border-black rounded-none bg-white text-black font-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active disabled:opacity-50 sm:w-auto"
                >
                    SNOOZE 15 MIN
                </Button>
            </div>

            {/* Break Tips */}
            <div className="mt-4 w-full max-w-md border-3 border-black rounded-none bg-brutal-yellow p-4 shadow-brutal">
                <p className="text-sm font-bold text-black">
                    💡 <span className="font-black uppercase">Break tip:</span> Stand up, stretch, and look away from your screen for at least 5 minutes.
                </p>
            </div>
        </div>
    );
}
