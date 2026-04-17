import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function PomodoroSection() {
    // Duration options
    const durationOptions = [
        { label: '5 sec', value: 0.05, description: 'Test confetti' }, // Special value < 1 = 5 seconds
        { label: '15 min', value: 15, description: 'Quick focus' },
        { label: '25 min', value: 25, description: 'Classic' },
        { label: '45 min', value: 45, description: 'Deep work' },
    ];

    // Timer state
    const [selectedDuration, setSelectedDuration] = useState(25); // in minutes
    const [defaultDuration, setDefaultDuration] = useState(25 * 60); // in seconds
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [sessionsCompleted, setSessionsCompleted] = useState(0);
    const [showCompletion, setShowCompletion] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Trigger confetti celebration
    const triggerConfetti = () => {
        // Fire confetti from 4 different positions for a bigger celebration
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        
        const randomInRange = (min: number, max: number) => {
            return Math.random() * (max - min) + min;
        };

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            // Fire from left
            confetti({
                particleCount: 50,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.6 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });

            // Fire from right
            confetti({
                particleCount: 50,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.6 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });

            // Fire from center
            confetti({
                particleCount: 75,
                angle: 90,
                spread: 70,
                origin: { x: 0.5, y: 0.5 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });

            // Fire from top
            confetti({
                particleCount: 50,
                angle: randomInRange(55, 125),
                spread: randomInRange(50, 70),
                origin: { x: randomInRange(0.3, 0.7), y: 0 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });
        }, 250);
    };

    // Format time as MM:SS
    const formatTime = (seconds: number) => {
        const roundedSeconds = Math.round(seconds); // Fix floating point issues
        const mins = Math.floor(roundedSeconds / 60);
        const secs = roundedSeconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Handle duration change
    const handleDurationChange = (minutes: number) => {
        if (isRunning) return; // Prevent change while running
        
        // Handle special case for test duration (5 seconds)
        const seconds = minutes < 1 ? 5 : Math.round(minutes * 60);
        setSelectedDuration(minutes);
        setDefaultDuration(seconds);
        setTimeLeft(seconds);
        setShowCompletion(false);
    };

    // Timer countdown logic
    useEffect(() => {
        if (isRunning && !isPaused && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        // Timer completed
                        setIsRunning(false);
                        setSessionsCompleted((count) => count + 1);
                        setShowCompletion(true);
                        
                        // 🎉 Trigger confetti celebration
                        triggerConfetti();
                        
                        // Hide completion message after 3 seconds
                        setTimeout(() => {
                            setShowCompletion(false);
                        }, 3000);
                        
                        return defaultDuration; // Reset to selected duration
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        // Cleanup interval on unmount
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, isPaused, timeLeft, defaultDuration]);

    // Button handlers
    const handleStart = () => {
        setIsRunning(true);
        setIsPaused(false);
        setShowCompletion(false);
    };

    const handlePause = () => {
        setIsPaused(true);
    };

    const handleReset = () => {
        setIsRunning(false);
        setIsPaused(false);
        setTimeLeft(defaultDuration); // Reset to selected duration
        setShowCompletion(false);
    };

    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center space-y-6 px-4">
            {/* Duration Selector */}
            <div className="flex flex-wrap justify-center gap-3">
                {durationOptions.map((option) => (
                    <Button
                        key={option.value}
                        variant={selectedDuration === option.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleDurationChange(option.value)}
                        disabled={isRunning}
                        className={`
                            border-3 border-black rounded-none font-black uppercase shadow-brutal brutal-hover
                            ${selectedDuration === option.value 
                                ? 'bg-black text-wellness-blue shadow-brutal-blue' 
                                : 'bg-wellness-blue text-white'
                            }
                            ${isRunning 
                                ? 'opacity-50 cursor-not-allowed' 
                                : ''
                            }
                        `}
                    >
                        {option.label.toUpperCase()}
                    </Button>
                ))}
            </div>

            {/* Timer Display */}
            <div className="text-center">
                <div className={`mb-4 border-6 border-black rounded-none px-8 py-4 font-black shadow-brutal-xl text-5xl sm:text-6xl md:text-7xl ${
                    isRunning && !isPaused ? 'bg-wellness-blue text-white' : 'bg-white text-black'
                }`}>
                    {formatTime(timeLeft)}
                </div>
                <p className="text-sm font-black text-black uppercase">
                    {showCompletion ? '🎉 SESSION COMPLETE!' : 'FOCUS SESSION'}
                </p>
            </div>

            {/* Timer Controls */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                {!isRunning || isPaused ? (
                    <Button
                        variant="default"
                        size="lg"
                        onClick={handleStart}
                        className="border-4 border-black rounded-none bg-wellness-blue text-white font-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active"
                    >
                        <Play className="mr-2 h-5 w-5" />
                        {isPaused ? 'RESUME' : 'START'}
                    </Button>
                ) : (
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={handlePause}
                        className="border-4 border-black rounded-none bg-white text-black font-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active"
                    >
                        <Pause className="mr-2 h-5 w-5" />
                        PAUSE
                    </Button>
                )}
                <Button
                    variant="ghost"
                    size="lg"
                    onClick={handleReset}
                    className="border-4 border-black rounded-none bg-brutal-gray text-black font-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active"
                >
                    <RotateCcw className="h-5 w-5" />
                </Button>
            </div>

            {/* Session Info */}
            <div className="mt-4 text-center border-3 border-black bg-brutal-yellow px-4 py-2 shadow-brutal">
                <p className="text-xs font-black text-black uppercase">
                    SESSIONS TODAY: <span className="text-lg">{sessionsCompleted}</span>
                </p>
            </div>
        </div>
    );
}
