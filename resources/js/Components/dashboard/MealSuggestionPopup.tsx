import { useState } from 'react';
import { Utensils, X } from 'lucide-react';
import { router } from '@inertiajs/react';

interface MealSuggestionPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MealSuggestionPopup({ isOpen, onClose }: MealSuggestionPopupProps) {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleYes = () => {
        // Navigate to lunch page
        router.visit(route('dashboard.lunch'));
        onClose();
    };

    const handleNo = () => {
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn">
            {/* Popup Container */}
            <div 
                className="relative max-w-lg w-full mx-4 border-6 border-black bg-brutal-purple p-8 shadow-brutal-xl transform transition-all duration-300 scale-100 opacity-100"
            >
                {/* Close Button */}
                <button
                    onClick={handleNo}
                    className="absolute top-3 right-3 border-3 border-black bg-white p-1.5 shadow-brutal hover:bg-brutal-yellow transition-colors"
                >
                    <X className="h-5 w-5 text-black" />
                </button>

                {/* Content */}
                <div className="text-center">
                    {/* Icon */}
                    <div className="mb-4 flex justify-center">
                        <div className="border-5 border-black bg-white p-4 shadow-brutal">
                            <Utensils className="h-12 w-12 text-brutal-purple" />
                        </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl sm:text-4xl font-black text-white uppercase mb-3 leading-tight">
                        HUNGRY? 🍽️
                    </h2>

                    {/* Message */}
                    <p className="text-lg sm:text-xl font-bold text-white mb-6 leading-relaxed">
                        Need help deciding what to eat for dinner?
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                            onClick={handleYes}
                            className="border-5 border-black bg-brutal-green text-black font-black uppercase px-6 py-3 text-lg shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                        >
                            YES, HELP ME! 🙋
                        </button>
                        <button
                            onClick={handleNo}
                            className="border-5 border-black bg-white text-black font-black uppercase px-6 py-3 text-lg shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]"
                        >
                            NO, THANKS
                        </button>
                    </div>

                    {/* Subtext */}
                    <p className="mt-4 text-sm font-bold text-white/80">
                        Get random meal suggestions to break the routine!
                    </p>
                </div>
            </div>
        </div>
    );
}
