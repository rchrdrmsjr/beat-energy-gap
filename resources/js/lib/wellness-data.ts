/**
 * Wellness Data - Static data for the wellness dashboard
 * Used for focus messages, meal suggestions, and other wellness content
 */

// Focus Messages - Rotated daily
export const focusMessages = [
    'Focus on one meaningful task first.',
    'Protect your energy before protecting your inbox.',
    'Finish one important thing before lunch.',
    'Productivity is consistency, not panic.',
    'Drink water before debugging reality.',
    'Deep work beats busy work every time.',
    'Your attention is your most valuable asset.',
    'Start with the hardest task while you\'re fresh.',
    'Progress over perfection today.',
    'One focused hour beats three distracted ones.',
    'Small daily improvements lead to stunning results.',
    'Your future self will thank you for focusing now.',
    'Eliminate distractions, amplify results.',
    'Quality over quantity in every task.',
    'Take breaks to maintain peak performance.',
];

// Meal Suggestions Interface
export interface Meal {
    name: string;
    category: 'Budget' | 'Healthy' | 'Quick' | 'Comfort';
    priceRange: string;
    description: string;
}

// Meal Suggestions - For lunch randomization
export const meals: Meal[] = [
    {
        name: 'Grilled Chicken Salad',
        category: 'Healthy',
        priceRange: '$12-15',
        description:
            'Fresh greens with grilled chicken, cherry tomatoes, and balsamic vinaigrette. Light and energizing!',
    },
    {
        name: 'Veggie Buddha Bowl',
        category: 'Healthy',
        priceRange: '$10-13',
        description:
            'Quinoa, roasted vegetables, chickpeas, and tahini dressing. Plant-powered goodness!',
    },
    {
        name: 'Turkey & Avocado Wrap',
        category: 'Quick',
        priceRange: '$8-11',
        description:
            'Whole wheat wrap with turkey, avocado, lettuce, and honey mustard. Grab and go!',
    },
    {
        name: 'Pasta Carbonara',
        category: 'Comfort',
        priceRange: '$14-17',
        description:
            'Creamy pasta with bacon, parmesan, and black pepper. Pure comfort food!',
    },
    {
        name: 'Poke Bowl',
        category: 'Healthy',
        priceRange: '$13-16',
        description:
            'Fresh tuna, rice, edamame, and sesame dressing. Light and satisfying!',
    },
    {
        name: 'Chicken Burrito',
        category: 'Comfort',
        priceRange: '$9-12',
        description:
            'Grilled chicken, rice, beans, cheese, and salsa wrapped in a warm tortilla.',
    },
    {
        name: 'Greek Salad',
        category: 'Healthy',
        priceRange: '$10-13',
        description:
            'Tomatoes, cucumber, olives, feta cheese, and olive oil. Mediterranean freshness!',
    },
    {
        name: 'Ramen Bowl',
        category: 'Comfort',
        priceRange: '$12-15',
        description:
            'Rich broth, noodles, soft-boiled egg, and pork belly. Warm and satisfying!',
    },
    {
        name: 'Sandwich & Soup Combo',
        category: 'Quick',
        priceRange: '$8-11',
        description:
            'Half sandwich with tomato soup. Classic and quick!',
    },
    {
        name: 'Stir-Fry Vegetables',
        category: 'Budget',
        priceRange: '$7-10',
        description:
            'Mixed vegetables with soy sauce over rice. Simple and affordable!',
    },
    {
        name: 'Margherita Pizza',
        category: 'Comfort',
        priceRange: '$11-14',
        description:
            'Fresh mozzarella, tomato sauce, and basil on crispy crust. Classic Italian!',
    },
    {
        name: 'Salmon Teriyaki',
        category: 'Healthy',
        priceRange: '$15-18',
        description:
            'Grilled salmon with teriyaki glaze, steamed rice, and vegetables. Omega-3 rich!',
    },
    {
        name: 'Falafel Wrap',
        category: 'Budget',
        priceRange: '$7-10',
        description:
            'Crispy falafel, hummus, lettuce, and tahini in pita bread. Vegetarian delight!',
    },
    {
        name: 'Chicken Noodle Soup',
        category: 'Quick',
        priceRange: '$6-9',
        description:
            'Homestyle chicken soup with noodles and vegetables. Warm and comforting!',
    },
    {
        name: 'Beef Tacos',
        category: 'Comfort',
        priceRange: '$10-13',
        description:
            'Seasoned beef, lettuce, cheese, and salsa in soft tortillas. Flavorful and fun!',
    },
];
