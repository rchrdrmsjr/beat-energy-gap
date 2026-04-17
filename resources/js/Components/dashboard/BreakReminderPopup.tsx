import { useEffect, useRef, useState } from 'react';
import { X, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BreakReminderPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BreakReminderPopup({ isOpen, onClose }: BreakReminderPopupProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsAnimating(true);
            
            // Start moderate confetti celebration
            triggerConfetti();
            
            // Play optional sound (shorter than breaktime sound)
            if (audioRef.current) {
                audioRef.current.loop = false; // Don't loop for break reminders
                audioRef.current.play().catch(err => {
                    console.log('Audio autoplay prevented:', err);
                });
            }
        } else {
            // Stop sound when closed
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
            setIsAnimating(false);
        }

        return () => {
            // Cleanup: stop sound
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, [isOpen]);

    const triggerConfetti = () => {
        const duration = 2000; // 2 seconds of confetti (less than breaktime)
        const animationEnd = Date.now() + duration;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            // Fire from left (moderate particles)
            confetti({
                particleCount: 25,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.6 },
                colors: ['#FF6B00', '#00FF00', '#0000FF', '#FFFF00'], // Orange theme
            });

            // Fire from right (moderate particles)
            confetti({
                particleCount: 25,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.6 },
                colors: ['#FF6B00', '#00FF00', '#0000FF', '#FFFF00'],
            });
        }, 400); // Less frequent than breaktime popup
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Audio Element (optional - can use different sound) */}
            <audio ref={audioRef} src="/sounds/break-reminder.mp3" />

            {/* Popup Overlay */}
            <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm">
                {/* Popup Container */}
                <div 
                    className={`
                        relative max-w-lg w-full mx-4 
                        border-6 border-black bg-brutal-orange p-6 sm:p-8 
                        shadow-brutal-xl
                        transform transition-all duration-300
                        ${isAnimating ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}
                    `}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 border-3 border-black bg-white p-2 shadow-brutal hover:bg-brutal-yellow transition-colors"
                    >
                        <X className="h-5 w-5 text-black" />
                    </button>

                    {/* Content */}
                    <div className="text-center">
                        {/* Icon */}
                        <div className="mb-4 flex justify-center">
                            <div className="border-5 border-black bg-white p-4 shadow-brutal animate-pulse">
                                <Clock className="h-12 w-12 text-brutal-orange" />
                            </div>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl sm:text-4xl font-black text-white uppercase mb-3 leading-tight">
                            BREAK TIME! ⏰
                        </h1>

                        {/* Message */}
                        <p className="text-lg sm:text-xl font-bold text-white mb-6 leading-relaxed">
                            Time to step away and recharge for 5 minutes!
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={onClose}
                                className="border-4 border-black bg-brutal-green text-black font-black uppercase px-6 py-3 text-lg shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                            >
                                TAKE A BREAK ✓
                            </button>
                            <button
                                onClick={onClose}
                                className="border-4 border-black bg-white text-black font-black uppercase px-6 py-3 text-lg shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                            >
                                SNOOZE 15 MIN
                            </button>
                        </div>

                        {/* Break Tips */}
                        <p className="mt-4 text-sm font-bold text-white">
                            💡 Stand up • 👀 Look away from screen • 🧘 Stretch
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}