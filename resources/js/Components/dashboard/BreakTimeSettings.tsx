import { useState, useEffect } from 'react';
import { Clock, Save, Bell, BellOff } from 'lucide-react';

interface BreakTimeSettings {
    enabled: boolean;
    time: string; // HH:MM format (24-hour)
    timezone: string;
}

export default function BreakTimeSettings() {
    const [settings, setSettings] = useState<BreakTimeSettings>({
        enabled: true,
        time: '17:00',
        timezone: 'Asia/Manila',
    });
    const [isSaved, setIsSaved] = useState(false);
    const [timeInput, setTimeInput] = useState('17:00');

    // Load settings from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('breaktimeSettings');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setSettings(parsed);
                setTimeInput(parsed.time);
            } catch (e) {
                console.error('Failed to parse break settings:', e);
            }
        }
    }, []);

    // Save settings to localStorage
    const handleSave = () => {
        // Validate time before saving
        if (!timeInput || !timeInput.match(/^\d{1,2}:\d{2}$/)) {
            alert('Please enter a valid time in HH:MM format');
            return;
        }

        const newSettings: BreakTimeSettings = {
            ...settings,
            time: timeInput,
        };
        
        localStorage.setItem('breaktimeSettings', JSON.stringify(newSettings));
        setSettings(newSettings);
        setIsSaved(true);

        // Dispatch event to notify other components
        window.dispatchEvent(new Event('breakSettingsUpdated'));

        // Reset saved indicator after 3 seconds
        setTimeout(() => {
            setIsSaved(false);
        }, 3000);
    };

    // Toggle enabled/disabled
    const handleToggle = () => {
        const newSettings = {
            ...settings,
            enabled: !settings.enabled,
        };
        localStorage.setItem('breaktimeSettings', JSON.stringify(newSettings));
        setSettings(newSettings);
        
        // Dispatch event to notify other components
        window.dispatchEvent(new Event('breakSettingsUpdated'));
    };

    // Format time for display (convert 24h to 12h)
    const formatTime12Hour = (time24: string) => {
        // Validate input
        if (!time24 || typeof time24 !== 'string') {
            return '12:00 AM';
        }

        // Check if time format is valid (HH:MM)
        if (!time24.match(/^\d{1,2}:\d{2}$/)) {
            return '12:00 AM';
        }

        const parts = time24.split(':');
        if (parts.length !== 2) {
            return '12:00 AM';
        }

        const hours = parseInt(parts[0], 10);
        const minutes = parseInt(parts[1], 10);

        // Validate parsed numbers
        if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
            return '12:00 AM';
        }

        const period = hours >= 12 ? 'PM' : 'AM';
        const hours12 = hours % 12 || 12;
        return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
    };

    // Calculate next notification time
    const getNextNotification = () => {
        if (!settings.enabled) return 'Disabled';
        
        const now = new Date();
        const [hours, minutes] = settings.time.split(':').map(Number);
        
        const nextTime = new Date();
        nextTime.setHours(hours, minutes, 0, 0);
        
        // If time has passed today, show tomorrow
        if (nextTime <= now) {
            nextTime.setDate(nextTime.getDate() + 1);
            return `Tomorrow at ${formatTime12Hour(settings.time)}`;
        }
        
        return `Today at ${formatTime12Hour(settings.time)}`;
    };

    return (
        <div className="space-y-6">
            {/* Current Settings Card */}
            <div className="border-5 border-black bg-brutal-cream p-6 shadow-brutal">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-black text-black uppercase">
                        Current Settings
                    </h3>
                    <button
                        onClick={handleToggle}
                        className={`border-3 border-black px-4 py-2 font-black uppercase text-sm shadow-brutal transition-all duration-100 hover:shadow-brutal-hover flex items-center gap-2 ${
                            settings.enabled 
                                ? 'bg-brutal-green text-black' 
                                : 'bg-brutal-gray text-black'
                        }`}
                    >
                        {settings.enabled ? (
                            <>
                                <Bell className="h-4 w-4" />
                                ENABLED
                            </>
                        ) : (
                            <>
                                <BellOff className="h-4 w-4" />
                                DISABLED
                            </>
                        )}
                    </button>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-black">Break Time:</span>
                        <span className="text-lg font-black text-black">
                            {formatTime12Hour(settings.time)}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-black">Timezone:</span>
                        <span className="text-sm font-black text-black">{settings.timezone}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-black">Next Notification:</span>
                        <span className="text-sm font-black text-brutal-blue">
                            {getNextNotification()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Edit Time Card */}
            <div className="border-5 border-black bg-white p-6 shadow-brutal">
                <div className="flex items-center gap-3 mb-4">
                    <div className="border-4 border-black bg-brutal-orange p-2 shadow-brutal">
                        <Clock className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-black text-black uppercase">
                        Set Break Time
                    </h3>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-black text-black uppercase mb-2">
                            Time (24-hour format)
                        </label>
                        <input
                            type="time"
                            value={timeInput}
                            onChange={(e) => {
                                const value = e.target.value;
                                // Only update if value is valid or empty (for clearing)
                                if (!value || value.match(/^\d{1,2}:\d{2}$/)) {
                                    setTimeInput(value);
                                }
                            }}
                            className="w-full border-4 border-black px-4 py-3 text-2xl font-black text-black shadow-brutal focus:outline-none focus:ring-4 focus:ring-brutal-blue"
                        />
                        <p className="mt-2 text-sm font-bold text-black/60">
                            {timeInput && timeInput.match(/^\d{1,2}:\d{2}$/) ? (
                                <>Preview: {formatTime12Hour(timeInput)} Manila Time</>
                            ) : (
                                <>Enter time in HH:MM format</>
                            )}
                        </p>
                    </div>

                    <button
                        onClick={handleSave}
                        className={`w-full border-5 border-black px-6 py-4 text-lg font-black uppercase shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px] flex items-center justify-center gap-2 ${
                            isSaved 
                                ? 'bg-brutal-green text-black' 
                                : 'bg-brutal-blue text-white'
                        }`}
                    >
                        {isSaved ? (
                            <>
                                <Save className="h-5 w-5" />
                                SAVED! ✓
                            </>
                        ) : (
                            <>
                                <Save className="h-5 w-5" />
                                SAVE SETTINGS
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Info Card */}
            <div className="border-4 border-black bg-brutal-yellow p-4 shadow-brutal">
                <p className="text-sm font-bold text-black">
                    💡 <span className="font-black uppercase">Tip:</span> Set your break time to match your usual end-of-day routine. You'll get a popup reminder with confetti and sound!
                </p>
            </div>
        </div>
    );
}
