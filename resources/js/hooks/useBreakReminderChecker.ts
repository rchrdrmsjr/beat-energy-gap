import { useState, useEffect } from 'react';

interface BreakTimeSettings {
    enabled: boolean;
    time: string;
    timezone: string;
}

export function useBreakReminderChecker() {
    const [showBreakReminder, setShowBreakReminder] = useState(false);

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
            console.log('[BreakReminder] Notifications disabled');
            return;
        }

        // Check if already shown today (separate from main breaktime)
        const lastShown = localStorage.getItem('breakReminderLastShown');
        const today = new Date().toDateString();

        if (lastShown === today) {
            console.log('[BreakReminder] Already shown today, skipping');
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

            console.log(`[BreakReminder] Checking time: ${manilaTime} vs ${settings.time}`);

            // Check if it's the configured break reminder time
            if (manilaTime === settings.time) {
                // Only trigger if not already shown today
                if (lastShown !== today) {
                    console.log('[BreakReminder] TIME MATCH! Triggering popup');
                    setShowBreakReminder(true);
                    // Mark as shown today (separate key from main breaktime)
                    localStorage.setItem('breakReminderLastShown', today);
                } else {
                    console.log('[BreakReminder] Time matched but already shown today');
                }
            }
        };

        // Check immediately
        console.log('[BreakReminder] Hook initialized, checking immediately');
        checkTime();

        // Then check every minute
        const interval = setInterval(checkTime, 60000); // 60 seconds
        console.log('[BreakReminder] Interval set up, checking every 60 seconds');

        return () => {
            console.log('[BreakReminder] Cleaning up interval');
            clearInterval(interval);
        };
    }, []); // Keep empty to run once, but now with logging

    const triggerBreakReminder = () => {
        console.log('[BreakReminder] Manual trigger activated');
        setShowBreakReminder(true);
    };

    const closeBreakReminder = () => {
        console.log('[BreakReminder] Popup closed');
        setShowBreakReminder(false);
    };

    return {
        showBreakReminder,
        triggerBreakReminder,
        closeBreakReminder,
    };
}