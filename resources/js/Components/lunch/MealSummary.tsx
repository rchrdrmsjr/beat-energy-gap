import type { RiceOption, ViandOption, DrinkOption } from '@/lib/lunch-data';

interface MealSummaryProps {
    riceSelection: RiceOption | null;
    viandSelection: ViandOption | null;
    drinkSelection: DrinkOption | null;
    totalPrice: { min: number; max: number };
    isComplete: boolean;
}

export default function MealSummary({
    riceSelection,
    viandSelection,
    drinkSelection,
    totalPrice,
    isComplete,
}: MealSummaryProps) {
    if (!isComplete) {
        return (
            <div className="border-5 border-black bg-gray-100 p-6 shadow-brutal">
                <h3 className="mb-4 text-center text-xl font-black uppercase text-gray-500">
                    YOUR MEAL COMBINATION
                </h3>
                <p className="text-center text-sm font-bold text-gray-400">
                    Spin all three slots to see your meal!
                </p>
            </div>
        );
    }

    return (
        <div className="border-5 border-black bg-brutal-yellow p-6 shadow-brutal-lg">
            <h3 className="mb-4 text-center text-2xl font-black uppercase text-black">
                YOUR MEAL COMBINATION
            </h3>

            {/* Meal Items */}
            <div className="space-y-3 mb-6">
                {/* Rice */}
                <div className="flex items-center gap-3 border-3 border-black bg-white p-3 shadow-brutal-sm">
                    {riceSelection?.image ? (
                        <img 
                            src={riceSelection.image} 
                            alt={riceSelection.name}
                            className="w-16 h-16 object-cover border-2 border-black"
                        />
                    ) : (
                        <div className="w-16 h-16 flex items-center justify-center border-2 border-black bg-gray-100">
                            <span className="text-2xl">🚫</span>
                        </div>
                    )}
                    <div className="flex-1">
                        <div className="font-black uppercase text-black">
                            {riceSelection?.name}
                        </div>
                        {riceSelection && riceSelection.price > 0 && (
                            <div className="text-sm font-bold text-black">
                                ₱{riceSelection.price}
                            </div>
                        )}
                    </div>
                </div>

                {/* Viand */}
                <div className="flex items-center gap-3 border-3 border-black bg-white p-3 shadow-brutal-sm">
                    {viandSelection?.image ? (
                        <img 
                            src={viandSelection.image} 
                            alt={viandSelection.name}
                            className="w-16 h-16 object-cover border-2 border-black"
                        />
                    ) : (
                        <div className="w-16 h-16 flex items-center justify-center border-2 border-black bg-gray-100">
                            <span className="text-2xl">🚫</span>
                        </div>
                    )}
                    <div className="flex-1">
                        <div className="font-black uppercase text-black">
                            {viandSelection?.name}
                        </div>
                        <div className="text-xs font-bold text-gray-600">
                            {viandSelection?.description}
                        </div>
                        {viandSelection && viandSelection.priceRange.min > 0 && (
                            <div className="text-sm font-bold text-black">
                                ₱{viandSelection.priceRange.min}-₱{viandSelection.priceRange.max}
                            </div>
                        )}
                    </div>
                </div>

                {/* Drink */}
                <div className="flex items-center gap-3 border-3 border-black bg-white p-3 shadow-brutal-sm">
                    {drinkSelection?.image ? (
                        <img 
                            src={drinkSelection.image} 
                            alt={drinkSelection.name}
                            className="w-16 h-16 object-cover border-2 border-black"
                        />
                    ) : (
                        <div className="w-16 h-16 flex items-center justify-center border-2 border-black bg-gray-100">
                            <span className="text-2xl">🚫</span>
                        </div>
                    )}
                    <div className="flex-1">
                        <div className="font-black uppercase text-black">
                            {drinkSelection?.name}
                        </div>
                        {drinkSelection && drinkSelection.price > 0 && (
                            <div className="text-sm font-bold text-black">
                                ₱{drinkSelection.price}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Total Price */}
            <div className="border-t-3 border-black pt-4">
                <div className="text-center">
                    <div className="text-sm font-black uppercase text-black mb-1">
                        ESTIMATED TOTAL
                    </div>
                    <div className="text-3xl font-black text-black">
                        {totalPrice.min === totalPrice.max
                            ? `₱${totalPrice.min}`
                            : `₱${totalPrice.min}-₱${totalPrice.max}`}
                    </div>
                </div>
            </div>

            {/* Special Messages */}
            {riceSelection?.id === 'no-rice' && viandSelection?.id === 'no-viand' && (
                <div className="mt-4 border-3 border-black bg-brutal-orange p-3 text-center shadow-brutal-sm">
                    <p className="text-sm font-black uppercase text-white">
                        ⚠️ JUST DRINKS? THAT'S BOLD!
                    </p>
                </div>
            )}
        </div>
    );
}
