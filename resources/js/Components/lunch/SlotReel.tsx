import { useEffect, useState } from 'react';
import type { RiceOption, ViandOption, DrinkOption } from '@/lib/lunch-data';

interface SlotReelProps {
    items: (RiceOption | ViandOption | DrinkOption)[];
    isSpinning: boolean;
    selectedItem: RiceOption | ViandOption | DrinkOption | null;
    slotColor: string;
    slotTitle: string;
}

export default function SlotReel({
    items,
    isSpinning,
    selectedItem,
    slotColor,
    slotTitle,
}: SlotReelProps) {
    const [displayItems, setDisplayItems] = useState<(RiceOption | ViandOption | DrinkOption)[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Create cycling display items for spinning effect
    useEffect(() => {
        if (isSpinning) {
            // Create array of 20 items for smooth spinning
            const cycleItems = [];
            for (let i = 0; i < 20; i++) {
                cycleItems.push(items[i % items.length]);
            }
            setDisplayItems(cycleItems);
            setCurrentIndex(0); // Reset index when starting spin

            // Rapid cycling animation
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % cycleItems.length);
            }, 50); // 50ms per item = fast spinning

            return () => clearInterval(interval);
        } else {
            // Clear display items when not spinning
            setDisplayItems([]);
            setCurrentIndex(0);
        }
    }, [isSpinning, items]);

    // Get display name (handle viand price range)
    const getItemName = (item: RiceOption | ViandOption | DrinkOption) => {
        return item.name;
    };

    // Get item price display
    const getItemPrice = (item: RiceOption | ViandOption | DrinkOption) => {
        if ('priceRange' in item) {
            // Viand with price range
            if (item.priceRange.min === 0 && item.priceRange.max === 0) {
                return '';
            }
            return `₱${item.priceRange.min}-${item.priceRange.max}`;
        } else {
            // Rice or Drink with fixed price
            if (item.price === 0) {
                return '';
            }
            return `₱${item.price}`;
        }
    };

    return (
        <div className="flex flex-col">
            {/* Slot Title */}
            <div className={`border-5 border-black ${slotColor} p-3 shadow-brutal`}>
                <h3 className="text-center text-xl font-black uppercase text-white">
                    {slotTitle}
                </h3>
            </div>

            {/* Slot Display Area */}
            <div className="relative h-[200px] overflow-hidden border-x-5 border-b-5 border-black bg-white">
                {isSpinning && displayItems.length > 0 && displayItems[currentIndex] ? (
                    // Spinning State
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="blur-sm">
                            <div className="text-center">
                                {displayItems[currentIndex].image ? (
                                    <img 
                                        src={displayItems[currentIndex].image} 
                                        alt={getItemName(displayItems[currentIndex])}
                                        className="w-24 h-24 object-cover border-3 border-black mx-auto"
                                    />
                                ) : (
                                    <div className="text-6xl">❓</div>
                                )}
                                <div className="mt-2 text-sm font-black uppercase text-black">
                                    {getItemName(displayItems[currentIndex])}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : selectedItem ? (
                    // Selected State
                    <div className="flex h-full flex-col items-center justify-center p-4">
                        {selectedItem.image ? (
                            <img 
                                src={selectedItem.image} 
                                alt={getItemName(selectedItem)}
                                className="w-32 h-32 object-cover border-3 border-black shadow-brutal-sm mb-3"
                            />
                        ) : (
                            <div className="w-32 h-32 flex items-center justify-center border-3 border-black bg-gray-100 mb-3">
                                <span className="text-5xl text-gray-400">🚫</span>
                            </div>
                        )}
                        <div className="text-center">
                            <div className="text-lg font-black uppercase text-black">
                                {getItemName(selectedItem)}
                            </div>
                            {getItemPrice(selectedItem) && (
                                <div className="mt-1 text-sm font-bold text-black">
                                    {getItemPrice(selectedItem)}
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // Empty State
                    <div className="flex h-full items-center justify-center">
                        <div className="text-center">
                            <div className="text-7xl text-gray-300">❓</div>
                            <div className="mt-2 text-sm font-black uppercase text-gray-400">
                                SPIN TO SELECT
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
