import { useState, useEffect } from 'react';

interface BreakTimeSettings {
    enabled: boolean;
    time: string;
    timezone: string;
}

export function useBreaktimeChecker() {
    const [showBreaktime, setShowBreaktime] = useState(false);

    useEffect(() => {
        // Load settings from localStorage
        const getSettings = (): BreakTimeSettings => {
            const saved = localStorage.getItem('breaktimeSettings');
            if (saved) {
                try {
                    return JSON.parse(saved);
                } catch (e) {
                    console.error('Failed to parse break settings:', e);
                }
            }
            // Default settings
            return {
                enabled: true,
                time: '17:00',
                timezone: 'Asia/Manila',
            };
        };

        const settings = getSettings();

        // Don't check if disabled
        if (!settings.enabled) {
            console.log('[Breaktime] Notifications disabled');
            return;
        }

        // Check if already shown today
        const lastShown = localStorage.getItem('breaktimeLastShown');
        const today = new Date().toDateString();

        if (lastShown === today) {
            console.log('[Breaktime] Already shown today, skipping');
            // Don't return early - still set up interval for debugging
            // return;
        }

        // Check time every minute
        const checkTime = () => {
            const now = new Date();
            const manilaTime = new Intl.DateTimeFormat('en-US', {
                timeZone: settings.timezone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
            }).format(now);

            console.log(`[Breaktime] Checking time: ${manilaTime} vs ${settings.time}`);

            // Check if it's the configured break time
            if (manilaTime === settings.time) {
                // Only trigger if not already shown today
                if (lastShown !== today) {
                    console.log('[Breaktime] TIME MATCH! Triggering popup');
                    setShowBreaktime(true);
                    // Mark as shown today
                    localStorage.setItem('breaktimeLastShown', today);
                } else {
                    console.log('[Breaktime] Time matched but already shown today');
                }
            }
        };

        // Check immediately
        console.log('[Breaktime] Hook initialized, checking immediately');
        checkTime();

        // Then check every minute
        const interval = setInterval(checkTime, 60000); // 60 seconds
        console.log('[Breaktime] Interval set up, checking every 60 seconds');

        return () => {
            console.log('[Breaktime] Cleaning up interval');
            clearInterval(interval);
        };
    }, []); // Keep empty to run once, but now with logging

    const triggerBreaktime = () => {
        console.log('[Breaktime] Manual trigger activated');
        setShowBreaktime(true);
    };

    const closeBreaktime = () => {
        console.log('[Breaktime] Popup closed');
        setShowBreaktime(false);
    };

    return {
        showBreaktime,
        triggerBreaktime,
        closeBreaktime,
    };
}
