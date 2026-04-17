/**
 * Lunch Slot Machine Data
 * Data for the slot machine lunch suggestion feature
 * Updated to use actual food images instead of emojis
 */

// Rice Options Interface
export interface RiceOption {
    id: string;
    name: string;
    image: string;
    price: number;
}

// Viand Options Interface
export interface ViandOption {
    id: string;
    name: string;
    image: string;
    category: 'Meat' | 'Seafood' | 'Vegetarian' | 'None';
    priceRange: { min: number; max: number };
    description: string;
}

// Drink Options Interface
export interface DrinkOption {
    id: string;
    name: string;
    image: string;
    category: 'Cold' | 'Hot' | 'Juice' | 'None';
    price: number;
}

// Rice Options
export const riceOptions: RiceOption[] = [
    { id: 'rice', name: 'Rice', image: '/images/rice/rice.png', price: 20 },
    { id: 'camel-cigarettes', name: 'Camel Cigarettes', image: '/images/rice/camel-cigarettes.jpg', price: 150 },
    { id: 'no-rice', name: 'No Rice', image: '', price: 0 },
];

// Viand Options
export const viandOptions: ViandOption[] = [
    {
        id: 'kikiam',
        name: 'Kikiam',
        image: '/images/viand/kikiam.jpg',
        category: 'Meat',
        priceRange: { min: 30, max: 50 },
        description: 'Filipino street food favorite',
    },
    {
        id: 'pares',
        name: 'Pares',
        image: '/images/viand/pares.jpg',
        category: 'Meat',
        priceRange: { min: 60, max: 80 },
        description: 'Braised beef with garlic rice',
    },
    {
        id: 'rice-chicken',
        name: 'Rice & Chicken',
        image: '/images/viand/rice-chicken.png',
        category: 'Meat',
        priceRange: { min: 70, max: 100 },
        description: 'Classic chicken with rice combo',
    },
    {
        id: 'siomai',
        name: 'Siomai',
        image: '/images/viand/siomai-karton.jpg',
        category: 'Meat',
        priceRange: { min: 25, max: 40 },
        description: 'Steamed pork dumplings',
    },
    {
        id: 'no-viand',
        name: 'No Viand',
        image: '',
        category: 'None',
        priceRange: { min: 0, max: 0 },
        description: 'Skip the main dish',
    },
];

// Drink Options
export const drinkOptions: DrinkOption[] = [
    { id: 'ice-coffee', name: 'Iced Coffee', image: '/images/drinks/ice-coffee.jpg', category: 'Cold', price: 40 },
    { id: 'sting', name: 'Sting Energy Drink', image: '/images/drinks/sting.jpg', category: 'Cold', price: 25 },
    { id: 'water', name: 'Water', image: '/images/drinks/water.jpg', category: 'Cold', price: 15 },
    { id: 'no-drink', name: 'No Drink', image: '', category: 'None', price: 0 },
];
