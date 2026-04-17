import { useState, useCallback, useMemo } from 'react';
import type { RiceOption, ViandOption, DrinkOption } from '@/lib/lunch-data';
import { riceOptions, viandOptions, drinkOptions } from '@/lib/lunch-data';
import confetti from 'canvas-confetti';

export function useSlotMachine() {
    const [riceSelection, setRiceSelection] = useState<RiceOption | null>(null);
    const [viandSelection, setViandSelection] = useState<ViandOption | null>(null);
    const [drinkSelection, setDrinkSelection] = useState<DrinkOption | null>(null);

    const [isRiceSpinning, setIsRiceSpinning] = useState(false);
    const [isViandSpinning, setIsViandSpinning] = useState(false);
    const [isDrinkSpinning, setIsDrinkSpinning] = useState(false);

    const [hasTriggeredConfetti, setHasTriggeredConfetti] = useState(false);

    // Get random item from array (avoid same as current)
    const getRandomItem = <T,>(items: T[], current: T | null): T => {
        if (items.length === 1) return items[0];
        
        const availableItems = current 
            ? items.filter(item => item !== current)
            : items;
        
        const randomIndex = Math.floor(Math.random() * availableItems.length);
        return availableItems[randomIndex];
    };

    // Trigger confetti celebration
    const triggerConfetti = useCallback(() => {
        const duration = 2000;
        const animationEnd = Date.now() + duration;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);

            // Fire from left
            confetti({
                particleCount: 20,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.6 },
                colors: ['#00FF00', '#FF6B00', '#0000FF'],
            });

            // Fire from right
            confetti({
                particleCount: 20,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.6 },
                colors: ['#00FF00', '#FF6B00', '#0000FF'],
            });
        }, 400);
    }, []);

    // Check if all slots have selections and trigger confetti
    const checkAndTriggerConfetti = useCallback((rice: RiceOption | null, viand: ViandOption | null, drink: DrinkOption | null) => {
        if (rice && viand && drink && !hasTriggeredConfetti) {
            setTimeout(() => {
                triggerConfetti();
                setHasTriggeredConfetti(true);
            }, 300); // Small delay after last slot stops
        }
    }, [hasTriggeredConfetti, triggerConfetti]);

    // Spin rice slot
    const spinRice = useCallback(() => {
        if (isRiceSpinning) return;

        setIsRiceSpinning(true);
        setHasTriggeredConfetti(false); // Reset confetti flag

        setTimeout(() => {
            const randomRice = getRandomItem(riceOptions, riceSelection);
            setRiceSelection(randomRice);
            setIsRiceSpinning(false);

            // Check if all slots complete
            checkAndTriggerConfetti(randomRice, viandSelection, drinkSelection);
        }, 2000);
    }, [isRiceSpinning, riceSelection, viandSelection, drinkSelection, checkAndTriggerConfetti]);

    // Spin viand slot
    const spinViand = useCallback(() => {
        if (isViandSpinning) return;

        setIsViandSpinning(true);
        setHasTriggeredConfetti(false); // Reset confetti flag

        setTimeout(() => {
            const randomViand = getRandomItem(viandOptions, viandSelection);
            setViandSelection(randomViand);
            setIsViandSpinning(false);

            // Check if all slots complete
            checkAndTriggerConfetti(riceSelection, randomViand, drinkSelection);
        }, 2000);
    }, [isViandSpinning, viandSelection, riceSelection, drinkSelection, checkAndTriggerConfetti]);

    // Spin drink slot
    const spinDrink = useCallback(() => {
        if (isDrinkSpinning) return;

        setIsDrinkSpinning(true);
        setHasTriggeredConfetti(false); // Reset confetti flag

        setTimeout(() => {
            const randomDrink = getRandomItem(drinkOptions, drinkSelection);
            setDrinkSelection(randomDrink);
            setIsDrinkSpinning(false);

            // Check if all slots complete
            checkAndTriggerConfetti(riceSelection, viandSelection, randomDrink);
        }, 2000);
    }, [isDrinkSpinning, drinkSelection, riceSelection, viandSelection, checkAndTriggerConfetti]);

    // Calculate total price
    const totalPrice = useMemo(() => {
        let min = 0;
        let max = 0;

        if (riceSelection) {
            min += riceSelection.price;
            max += riceSelection.price;
        }

        if (viandSelection) {
            min += viandSelection.priceRange.min;
            max += viandSelection.priceRange.max;
        }

        if (drinkSelection) {
            min += drinkSelection.price;
            max += drinkSelection.price;
        }

        return { min, max };
    }, [riceSelection, viandSelection, drinkSelection]);

    // Check if all slots have selections
    const isComplete = useMemo(() => {
        return !!(riceSelection && viandSelection && drinkSelection);
    }, [riceSelection, viandSelection, drinkSelection]);

    return {
        // State
        riceSelection,
        viandSelection,
        drinkSelection,
        isRiceSpinning,
        isViandSpinning,
        isDrinkSpinning,

        // Actions
        spinRice,
        spinViand,
        spinDrink,

        // Computed
        totalPrice,
        isComplete,
    };
}
