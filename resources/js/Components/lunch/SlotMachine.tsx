import { Dices } from 'lucide-react';
import SlotReel from './SlotReel';
import MealSummary from './MealSummary';
import { useSlotMachine } from '@/hooks/useSlotMachine';
import { riceOptions, viandOptions, drinkOptions } from '@/lib/lunch-data';

export default function SlotMachine() {
    const {
        riceSelection,
        viandSelection,
        drinkSelection,
        isRiceSpinning,
        isViandSpinning,
        isDrinkSpinning,
        spinRice,
        spinViand,
        spinDrink,
        totalPrice,
        isComplete,
    } = useSlotMachine();

    return (
        <div className="space-y-8">
            {/* Slot Machine Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Rice Slot */}
                <div className="flex flex-col">
                    <SlotReel
                        items={riceOptions}
                        isSpinning={isRiceSpinning}
                        selectedItem={riceSelection}
                        slotColor="bg-brutal-green"
                        slotTitle="RICE"
                    />
                    <button
                        onClick={spinRice}
                        disabled={isRiceSpinning}
                        className={`
                            mt-4 border-5 border-black font-black uppercase shadow-brutal
                            transition-all duration-100 px-6 py-4 text-lg
                            flex items-center justify-center gap-2
                            ${
                                isRiceSpinning
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                                    : 'bg-brutal-purple text-white hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]'
                            }
                        `}
                    >
                        <Dices className={`h-5 w-5 ${isRiceSpinning ? 'animate-spin' : ''}`} />
                        {isRiceSpinning ? 'SPINNING...' : 'SPIN RICE'}
                    </button>
                </div>

                {/* Viand Slot */}
                <div className="flex flex-col">
                    <SlotReel
                        items={viandOptions}
                        isSpinning={isViandSpinning}
                        selectedItem={viandSelection}
                        slotColor="bg-brutal-orange"
                        slotTitle="VIAND"
                    />
                    <button
                        onClick={spinViand}
                        disabled={isViandSpinning}
                        className={`
                            mt-4 border-5 border-black font-black uppercase shadow-brutal
                            transition-all duration-100 px-6 py-4 text-lg
                            flex items-center justify-center gap-2
                            ${
                                isViandSpinning
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                                    : 'bg-brutal-purple text-white hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]'
                            }
                        `}
                    >
                        <Dices className={`h-5 w-5 ${isViandSpinning ? 'animate-spin' : ''}`} />
                        {isViandSpinning ? 'SPINNING...' : 'SPIN VIAND'}
                    </button>
                </div>

                {/* Drink Slot */}
                <div className="flex flex-col">
                    <SlotReel
                        items={drinkOptions}
                        isSpinning={isDrinkSpinning}
                        selectedItem={drinkSelection}
                        slotColor="bg-brutal-blue"
                        slotTitle="DRINK"
                    />
                    <button
                        onClick={spinDrink}
                        disabled={isDrinkSpinning}
                        className={`
                            mt-4 border-5 border-black font-black uppercase shadow-brutal
                            transition-all duration-100 px-6 py-4 text-lg
                            flex items-center justify-center gap-2
                            ${
                                isDrinkSpinning
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                                    : 'bg-brutal-purple text-white hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]'
                            }
                        `}
                    >
                        <Dices className={`h-5 w-5 ${isDrinkSpinning ? 'animate-spin' : ''}`} />
                        {isDrinkSpinning ? 'SPINNING...' : 'SPIN DRINK'}
                    </button>
                </div>
            </div>

            {/* Meal Summary */}
            <MealSummary
                riceSelection={riceSelection}
                viandSelection={viandSelection}
                drinkSelection={drinkSelection}
                totalPrice={totalPrice}
                isComplete={isComplete}
            />
        </div>
    );
}
