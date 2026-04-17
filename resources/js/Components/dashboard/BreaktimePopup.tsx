import { useEffect, useRef, useState, useCallback } from 'react';
import { X, Coffee, Skull } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BreaktimePopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BreaktimePopup({ isOpen, onClose }: BreaktimePopupProps) {
    const audio1Ref = useRef<HTMLAudioElement | null>(null);
    const audio2Ref = useRef<HTMLAudioElement | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentAudio, setCurrentAudio] = useState<'part1' | 'part2'>('part1');
    
    // 😈💤 SLEEP ENFORCEMENT STATE 💤😈
    const [sleepCountdown, setSleepCountdown] = useState<number | null>(null);
    const [showFinalWarning, setShowFinalWarning] = useState(false);
    const [audioCycleCount, setAudioCycleCount] = useState(0);
    const [sleepEnforcementActive, setSleepEnforcementActive] = useState(false);
    
    // 🔧 REFS FOR STABLE VALUES (FIX STALE CLOSURE & EFFECT RE-RUNS)
    const isOpenRef = useRef(isOpen);
    const sleepEnforcementActiveRef = useRef(false);
    const graceTimerRef = useRef<NodeJS.Timeout | null>(null);
    const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
    
    // Keep isOpenRef in sync with isOpen prop
    useEffect(() => {
        isOpenRef.current = isOpen;
    }, [isOpen]);

    // Audio control functions
    const playPart1 = useCallback(() => {
        if (audio1Ref.current) {
            audio1Ref.current.currentTime = 0;
            audio1Ref.current.play().catch(err => {
                console.log('[Breaktime Audio] Part 1 autoplay prevented:', err);
            });
            setCurrentAudio('part1');
            console.log('[Breaktime Audio] Part 1 started');
        }
    }, []);

    const playPart2 = useCallback(() => {
        if (audio2Ref.current) {
            audio2Ref.current.currentTime = 0;
            audio2Ref.current.play().catch(err => {
                console.log('[Breaktime Audio] Part 2 autoplay prevented:', err);
            });
            setCurrentAudio('part2');
            console.log('[Breaktime Audio] Part 2 started');
        }
    }, []);

    const stopAllAudio = useCallback(() => {
        if (audio1Ref.current) {
            audio1Ref.current.pause();
            audio1Ref.current.currentTime = 0;
        }
        if (audio2Ref.current) {
            audio2Ref.current.pause();
            audio2Ref.current.currentTime = 0;
        }
        console.log('[Breaktime Audio] Stopped all audio');
    }, []);

    // 😈💤 SLEEP ENFORCEMENT FUNCTIONS 💤😈
    const executeSleepCommand = useCallback(async () => {
        try {
            console.log('🚨 [SLEEP ENFORCER] Executing sleep command... GOODNIGHT! 💤😈');
            
            // 🎭 DEMO MODE: Show success without actually sleeping
            // Remove this block and uncomment the API call below for production
            console.log('💤 [SLEEP ENFORCER] DEMO MODE: Sleep command simulated successfully!');
            alert('💤 SLEEP MODE ACTIVATED! (Demo Mode - PC would sleep in production) Sweet dreams, workaholic! 😴');
            return;
            
            // PRODUCTION MODE: Uncomment below to actually call sleep API
            /*
            // Get CSRF token
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            
            const response = await fetch('/api/system/sleep', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrfToken || '',
                },
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('💤 [SLEEP ENFORCER] Sleep command sent successfully:', result.message);
                alert('💤 SLEEP MODE ACTIVATED! Sweet dreams, workaholic! 😴');
            } else {
                console.error('❌ [SLEEP ENFORCER] Sleep command failed:', result.message);
                alert('❌ Sleep failed, but you still need a break! 😤');
            }
            */
        } catch (error) {
            console.error('💥 [SLEEP ENFORCER] Error executing sleep command:', error);
            alert('💥 Error executing sleep, but TAKE A BREAK ANYWAY! 😡');
        }
    }, []);

    const startSleepCountdown = useCallback(() => {
        console.log('⚠️ [SLEEP ENFORCER] 🚨 startSleepCountdown CALLED!');
        console.log(`[SLEEP ENFORCER] State at function entry:`);
        console.log(`[SLEEP ENFORCER] - isOpen: ${isOpen}`);
        console.log(`[SLEEP ENFORCER] - sleepEnforcementActiveRef.current: ${sleepEnforcementActiveRef.current}`);
        
        console.log('[SLEEP ENFORCER] Setting sleepEnforcementActiveRef.current = true');
        sleepEnforcementActiveRef.current = true;
        setSleepEnforcementActive(true); // For UI state
        console.log('[SLEEP ENFORCER] Ref and state updated');
        
        // Clear any existing timer
        if (graceTimerRef.current) {
            console.log('[SLEEP ENFORCER] Clearing existing grace timer');
            clearTimeout(graceTimerRef.current);
        }
        
        const timeoutStart = Date.now();
        const timeoutStartISO = new Date(timeoutStart).toISOString();
        console.log(`[SLEEP ENFORCER] ⏰ Starting 30-second timer at ${timeoutStartISO}`);
        console.log(`[SLEEP ENFORCER] 🔒 CAPTURED VALUES IN CLOSURE:`);
        console.log(`[SLEEP ENFORCER] - isOpen (captured): ${isOpen} (will use isOpenRef.current instead)`);
        console.log(`[SLEEP ENFORCER] - sleepEnforcementActiveRef will be checked via .current (always fresh!)`);
        
        // Wait 30 seconds grace period
        graceTimerRef.current = setTimeout(() => {
            const timeoutEnd = Date.now();
            const elapsed = ((timeoutEnd - timeoutStart) / 1000).toFixed(2);
            const timeoutEndISO = new Date(timeoutEnd).toISOString();
            
            console.log(`[SLEEP ENFORCER] ⏰ 30-SECOND TIMER FIRED at ${timeoutEndISO}`);
            console.log(`[SLEEP ENFORCER] Elapsed time: ${elapsed} seconds`);
            console.log(`[SLEEP ENFORCER] 🔍 CHECKING CONDITION NOW...`);
            console.log(`[SLEEP ENFORCER] Values being checked:`);
            console.log(`[SLEEP ENFORCER] - isOpenRef.current: ${isOpenRef.current}`);
            console.log(`[SLEEP ENFORCER] - sleepEnforcementActiveRef.current: ${sleepEnforcementActiveRef.current}`);
            console.log(`[SLEEP ENFORCER] - Combined (isOpenRef.current && ref.current): ${isOpenRef.current && sleepEnforcementActiveRef.current}`);
            
            if (isOpenRef.current && sleepEnforcementActiveRef.current) {
                console.log('🚨 [SLEEP ENFORCER] ✅ CONDITION PASSED! Grace period over! FINAL WARNING! ⚠️💤');
                console.log('[SLEEP ENFORCER] Calling setShowFinalWarning(true)...');
                setShowFinalWarning(true);
                console.log('[SLEEP ENFORCER] Calling setSleepCountdown(10)...');
                setSleepCountdown(10);
                
                console.log('[SLEEP ENFORCER] Starting 10-second countdown interval...');
                // Final 10-second countdown
                countdownIntervalRef.current = setInterval(() => {
                    setSleepCountdown(prev => {
                        console.log(`[SLEEP ENFORCER] Countdown tick: ${prev} -> ${prev ? prev - 1 : 'null'}`);
                        if (prev === null || prev <= 1) {
                            console.log('[SLEEP ENFORCER] Countdown reached 0! Clearing interval...');
                            if (countdownIntervalRef.current) {
                                clearInterval(countdownIntervalRef.current);
                            }
                            if (isOpenRef.current && sleepEnforcementActiveRef.current) {
                                console.log('[SLEEP ENFORCER] 💤 EXECUTING SLEEP COMMAND NOW!');
                                executeSleepCommand();
                            } else {
                                console.log('[SLEEP ENFORCER] ❌ Sleep cancelled (popup closed or enforcement disabled)');
                            }
                            return null;
                        }
                        return prev - 1;
                    });
                }, 1000);
            } else {
                console.log('[SLEEP ENFORCER] ❌ CONDITION FAILED! Final warning NOT shown!');
                console.log('[SLEEP ENFORCER] Reason analysis:');
                console.log(`[SLEEP ENFORCER] - isOpenRef.current is ${isOpenRef.current} (expected: true)`);
                console.log(`[SLEEP ENFORCER] - sleepEnforcementActiveRef.current is ${sleepEnforcementActiveRef.current} (expected: true)`);
            }
        }, 30000); // 30 seconds grace period
    }, [executeSleepCommand]);

    const cancelSleepEnforcement = useCallback(() => {
        console.log('✅ [SLEEP ENFORCER] cancelSleepEnforcement CALLED - user took action!');
        console.log('[SLEEP ENFORCER] Clearing all timers and resetting state...');
        
        // Clear timers
        if (graceTimerRef.current) {
            clearTimeout(graceTimerRef.current);
            graceTimerRef.current = null;
            console.log('[SLEEP ENFORCER] Grace timer cleared');
        }
        if (countdownIntervalRef.current) {
            clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
            console.log('[SLEEP ENFORCER] Countdown interval cleared');
        }
        
        // Reset state and ref
        sleepEnforcementActiveRef.current = false;
        setSleepEnforcementActive(false);
        setShowFinalWarning(false);
        setSleepCountdown(null);
        setAudioCycleCount(0);
        console.log('[SLEEP ENFORCER] Sleep enforcement cancelled successfully');
    }, []);

    useEffect(() => {
        console.log(`[BREAKTIME EFFECT] Effect triggered. isOpen: ${isOpen}`);
        
        if (isOpen) {
            console.log('[BREAKTIME EFFECT] Popup opened - initializing...');
            setIsAnimating(true);
            
            // Start confetti celebration
            triggerConfetti();
            
            // Reset sleep enforcement state
            console.log('[BREAKTIME EFFECT] Resetting sleep enforcement state...');
            sleepEnforcementActiveRef.current = false;
            setSleepEnforcementActive(false);
            setShowFinalWarning(false);
            setSleepCountdown(null);
            setAudioCycleCount(0);
            console.log('[BREAKTIME EFFECT] Sleep enforcement state reset complete');
            
            // Setup audio event listeners with SLEEP ENFORCEMENT! 😈
            const handlePart1Ended = () => {
                console.log('[Breaktime Audio] Part 1 ended, playing Part 2');
                playPart2();
            };
            
            const handlePart2Ended = () => {
                console.log(`[AUDIO CYCLE] 🎵 Part 2 ended`);
                
                // Use functional setState to avoid needing audioCycleCount in dependencies
                setAudioCycleCount(prev => {
                    const newCycleCount = prev + 1;
                    console.log(`[AUDIO CYCLE] Cycle count: ${prev} -> ${newCycleCount}`);
                    console.log(`[Breaktime Audio] Part 2 ended, cycle ${newCycleCount} complete`);
                    
                    // After 2 complete cycles (Part 1 → Part 2 → Part 1 → Part 2), START SLEEP ENFORCEMENT! 😈💤
                    console.log(`[AUDIO CYCLE] Checking if should trigger sleep enforcement...`);
                    console.log(`[AUDIO CYCLE] - newCycleCount >= 2? ${newCycleCount >= 2}`);
                    console.log(`[AUDIO CYCLE] - !sleepEnforcementActiveRef.current? ${!sleepEnforcementActiveRef.current}`);
                    console.log(`[AUDIO CYCLE] - Combined condition: ${newCycleCount >= 2 && !sleepEnforcementActiveRef.current}`);
                    
                    if (newCycleCount >= 2 && !sleepEnforcementActiveRef.current) {
                        console.log('🚨 [SLEEP ENFORCER] ✅ 2 audio cycles complete! User is ignoring break! ACTIVATING SLEEP ENFORCEMENT! 😈💤');
                        console.log(`[SLEEP ENFORCER] State BEFORE calling startSleepCountdown: sleepEnforcementActiveRef.current=${sleepEnforcementActiveRef.current}`);
                        startSleepCountdown();
                    } else {
                        console.log('[Breaktime Audio] Looping back to Part 1 (not enough cycles yet or enforcement already active)');
                        playPart1();
                    }
                    
                    return newCycleCount;
                });
            };
            
            // Attach event listeners
            console.log('[BREAKTIME EFFECT] Attaching audio event listeners...');
            if (audio1Ref.current) {
                audio1Ref.current.addEventListener('ended', handlePart1Ended);
                console.log('[BREAKTIME EFFECT] Part 1 listener attached');
            }
            if (audio2Ref.current) {
                audio2Ref.current.addEventListener('ended', handlePart2Ended);
                console.log('[BREAKTIME EFFECT] Part 2 listener attached');
            }
            
            // Start playing Part 1
            console.log('[BREAKTIME EFFECT] Starting audio playback...');
            playPart1();
            
            // Cleanup function
            return () => {
                console.log('[BREAKTIME EFFECT] Cleanup triggered - removing listeners and stopping audio');
                if (audio1Ref.current) {
                    audio1Ref.current.removeEventListener('ended', handlePart1Ended);
                }
                if (audio2Ref.current) {
                    audio2Ref.current.removeEventListener('ended', handlePart2Ended);
                }
                stopAllAudio();
                cancelSleepEnforcement();
            };
        } else {
            // Popup closed - stop all audio and cancel sleep enforcement
            console.log('[BREAKTIME EFFECT] Popup closed - cleaning up');
            stopAllAudio();
            cancelSleepEnforcement();
            setIsAnimating(false);
        }
    }, [isOpen, playPart1, playPart2, stopAllAudio, startSleepCountdown, cancelSleepEnforcement]);

    // 🔥 ESCAPE KEY HANDLER - Emergency exit! 🔥
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && showFinalWarning) {
                console.log('🔥 [SLEEP ENFORCER] ESCAPE KEY PRESSED! Emergency cancellation! 🔥');
                cancelSleepEnforcement();
                stopAllAudio();
                onClose();
            }
        };

        if (showFinalWarning) {
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [showFinalWarning, cancelSleepEnforcement, stopAllAudio, onClose]);

    const triggerConfetti = () => {
        const duration = 3000; // Reduced to 3 seconds
        const animationEnd = Date.now() + duration;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            // Fire from left (reduced particles)
            confetti({
                particleCount: 30,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.6 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });

            // Fire from right (reduced particles)
            confetti({
                particleCount: 30,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.6 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });

            // Fire from center (reduced particles)
            confetti({
                particleCount: 40,
                angle: 90,
                spread: 70,
                origin: { x: 0.5, y: 0.5 },
                colors: ['#00FF00', '#0000FF', '#FF6B00', '#9D00FF', '#FFFF00'],
            });
        }, 500); // Reduced frequency to 500ms
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Two Audio Elements */}
            <audio ref={audio1Ref} src="/sounds/breaktime-part1.mp3" />
            <audio ref={audio2Ref} src="/sounds/breaktime-part2.mp3" />

            {/* Full Screen Overlay */}
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm">
                {/* Popup Container */}
                <div 
                    className={`
                        relative max-w-2xl w-full mx-4 
                        border-8 border-black bg-brutal-orange p-8 sm:p-12 
                        shadow-brutal-xl
                        transform transition-all duration-500
                        ${isAnimating ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}
                    `}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 border-4 border-black bg-white p-2 shadow-brutal hover:bg-brutal-yellow transition-colors"
                    >
                        <X className="h-6 w-6 text-black" />
                    </button>

                    {/* Content */}
                    <div className="text-center">
                        {/* Icon */}
                        <div className="mb-6 flex justify-center">
                            <div className="border-6 border-black bg-white p-6 shadow-brutal-lg animate-bounce">
                                <Coffee className="h-20 w-20 text-brutal-orange" />
                            </div>
                        </div>

                        {/* Title */}
                        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white uppercase mb-4 leading-tight animate-pulse">
                            IT'S 5 PM!
                        </h1>

                        {/* Subtitle */}
                        <h2 className="text-3xl sm:text-4xl font-black text-black uppercase mb-6">
                            BREAK TIME! 🎉
                        </h2>

                        {/* Message */}
                        <p className="text-xl sm:text-2xl font-bold text-white mb-8 leading-relaxed">
                            Time to step away, recharge, and enjoy your well-deserved break!
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => {
                                    stopAllAudio();
                                    cancelSleepEnforcement();
                                    onClose();
                                }}
                                className="border-5 border-black bg-brutal-green text-black font-black uppercase px-8 py-4 text-xl shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                            >
                                TAKE A BREAK NOW
                            </button>
                            <button
                                onClick={() => {
                                    stopAllAudio();
                                    cancelSleepEnforcement();
                                    onClose();
                                }}
                                className="border-5 border-black bg-white text-black font-black uppercase px-8 py-4 text-xl shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                            >
                                DISMISS
                            </button>
                        </div>

                        {/* Fun Message */}
                        <p className="mt-6 text-sm font-bold text-white">
                            ☕ Grab a coffee • 🚶 Take a walk • 🧘 Stretch it out
                        </p>
                    </div>
                    
                    {/* 😈💤 FINAL WARNING OVERLAY - SLEEP ENFORCEMENT! 💤😈 */}
                    {showFinalWarning && (
                        <div className="absolute inset-0 bg-red-600/95 flex items-center justify-center z-20 border-8 border-black">
                            <div className="text-center text-white p-8">
                                <div className="mb-6">
                                    <Skull className="h-24 w-24 mx-auto text-white animate-bounce" />
                                </div>
                                
                                <h2 className="text-4xl sm:text-6xl font-black mb-4 animate-pulse">
                                    ⚠️ FINAL WARNING! ⚠️
                                </h2>
                                
                                <div className="text-6xl sm:text-8xl font-black mb-4 text-yellow-300">
                                    {sleepCountdown}
                                </div>
                                
                                <p className="text-2xl sm:text-3xl font-bold mb-6">
                                    PC WILL SLEEP IN {sleepCountdown} SECONDS!
                                </p>
                                
                                <p className="text-lg sm:text-xl mb-6">
                                    🚨 SAVE YOUR WORK NOW! 🚨<br/>
                                    Click DISMISS to cancel sleep mode!
                                </p>
                                
                                <button
                                    onClick={() => {
                                        cancelSleepEnforcement();
                                        stopAllAudio();
                                        onClose();
                                    }}
                                    className="bg-white text-red-600 px-8 py-4 font-black text-2xl border-5 border-black shadow-brutal hover:shadow-brutal-hover transition-all duration-100 hover:translate-x-[-2px] hover:translate-y-[-2px] animate-pulse"
                                >
                                    💀 DISMISS NOW! 💀
                                </button>
                                
                                <p className="mt-4 text-sm opacity-75">
                                    Press ESC key to cancel
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
