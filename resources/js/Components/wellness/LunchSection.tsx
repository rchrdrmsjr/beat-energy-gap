import { RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { meals, type Meal } from '@/lib/wellness-data';

export default function LunchSection() {
    const [currentMeal, setCurrentMeal] = useState<Meal>(meals[0]);
    const [isAnimating, setIsAnimating] = useState(false);

    // Get a random meal that's different from the current one
    const getRandomMeal = () => {
        const availableMeals = meals.filter(
            (meal) => meal.name !== currentMeal.name,
        );
        const randomIndex = Math.floor(Math.random() * availableMeals.length);
        return availableMeals[randomIndex];
    };

    // Handle suggest button click
    const handleSuggestMeal = () => {
        setIsAnimating(true);
        const newMeal = getRandomMeal();
        
        // Small delay for animation effect
        setTimeout(() => {
            setCurrentMeal(newMeal);
            setIsAnimating(false);
        }, 150);
    };

    // Set initial random meal on component mount
    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * meals.length);
        setCurrentMeal(meals[randomIndex]);
    }, []);

    // Get category color (neo-brutalism)
    const getCategoryColor = (category: Meal['category']) => {
        const colors = {
            Budget: 'bg-brutal-green text-black',
            Healthy: 'bg-brutal-blue text-white',
            Quick: 'bg-brutal-orange text-white',
            Comfort: 'bg-brutal-purple text-white',
        };
        return colors[category];
    };

    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center space-y-6 px-4">
            {/* Lunch Icon */}
            <div className="border-4 border-black bg-brutal-purple p-4 shadow-brutal">
                <Sparkles className="h-8 w-8 text-black" />
            </div>

            {/* Lunch Suggestion */}
            <div className="text-center">
                <h3 className="text-lg font-black text-black uppercase sm:text-xl">
                    TODAY'S LUNCH SUGGESTION
                </h3>
                <p className="mt-2 text-sm font-bold text-black">
                    NEED INSPIRATION FOR YOUR MEAL?
                </p>
            </div>

            {/* Meal Card */}
            <div
                className={`w-full max-w-md border-5 border-black rounded-none bg-brutal-purple p-4 shadow-brutal-lg transition-opacity duration-150 sm:p-6 ${
                    isAnimating ? 'opacity-50' : 'opacity-100'
                }`}
            >
                <div className="mb-2 flex items-center justify-between">
                    <span
                        className={`border-3 border-black rounded-none px-2 py-1 text-xs font-black uppercase shadow-brutal-sm ${getCategoryColor(currentMeal.category)}`}
                    >
                        {currentMeal.category}
                    </span>
                    <span className="text-sm font-black text-black">
                        {currentMeal.priceRange}
                    </span>
                </div>
                <h4 className="text-base font-black text-black uppercase sm:text-lg">
                    {currentMeal.name}
                </h4>
                <p className="mt-2 text-sm font-bold text-black">
                    {currentMeal.description}
                </p>
            </div>

            {/* Action Button */}
            <Button
                variant="default"
                size="lg"
                onClick={handleSuggestMeal}
                disabled={isAnimating}
                className="w-full max-w-xs border-4 border-black rounded-none bg-brutal-purple text-white font-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active"
            >
                <RefreshCw
                    className={`mr-2 h-4 w-4 ${isAnimating ? 'animate-spin' : ''}`}
                />
                SUGGEST ANOTHER MEAL
            </Button>

            {/* Meal Categories */}
            <div className="flex flex-wrap justify-center gap-2">
                <span className="border-3 border-black rounded-none bg-brutal-green px-3 py-1 text-xs font-black text-black uppercase shadow-brutal-sm">
                    BUDGET
                </span>
                <span className="border-3 border-black rounded-none bg-brutal-blue px-3 py-1 text-xs font-black text-white uppercase shadow-brutal-sm">
                    HEALTHY
                </span>
                <span className="border-3 border-black rounded-none bg-brutal-orange px-3 py-1 text-xs font-black text-white uppercase shadow-brutal-sm">
                    QUICK
                </span>
                <span className="border-3 border-black rounded-none bg-brutal-purple px-3 py-1 text-xs font-black text-white uppercase shadow-brutal-sm">
                    COMFORT
                </span>
            </div>
        </div>
    );
}
