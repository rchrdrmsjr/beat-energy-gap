# 🎰 LUNCH SLOT MACHINE - COMPREHENSIVE IMPLEMENTATION PLAN

## 📋 OVERVIEW

Transform the current lunch suggestion page into an interactive **3-slot machine system** where users can spin to randomly select:
1. **Rice Slot** - Rice or No Rice
2. **Viand Slot** - Main dish selection (or No Viand)
3. **Drink Slot** - Beverage selection

## 🎯 DESIGN CONCEPT

### Neo-Brutalist Slot Machine Aesthetic
- **Thick black borders** (5-8px) around each slot
- **Bold, uppercase text** for all labels
- **Vibrant colors** for each slot category
- **Shadow-brutal effects** for depth
- **Animated spinning** with smooth transitions
- **Confetti celebration** when all slots stop

### Layout Structure
```
┌─────────────────────────────────────────────────┐
│  🍽️ LUNCH SLOT MACHINE                         │
│  Spin each slot to discover your perfect meal!  │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │  RICE    │  │  VIAND   │  │  DRINK   │     │
│  │  SLOT    │  │  SLOT    │  │  SLOT    │     │
│  ├──────────┤  ├──────────┤  ├──────────┤     │
│  │          │  │          │  │          │     │
│  │  [ITEM]  │  │  [ITEM]  │  │  [ITEM]  │     │
│  │          │  │          │  │          │     │
│  ├──────────┤  ├──────────┤  ├──────────┤     │
│  │ [🎰SPIN] │  │ [🎰SPIN] │  │ [🎰SPIN] │     │
│  └──────────┘  └──────────┘  └──────────┘     │
│                                                  │
│  ┌─────────────────────────────────────────┐   │
│  │  YOUR MEAL COMBINATION                   │   │
│  │  🍚 Rice + 🍗 Chicken + 🥤 Iced Tea     │   │
│  │  Estimated: ₱150-200                     │   │
│  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

## 🗂️ DATA STRUCTURE

### 1. Rice Options
```typescript
interface RiceOption {
    id: string;
    name: string;
    emoji: string;
    price: number;
}

const riceOptions: RiceOption[] = [
    { id: 'white-rice', name: 'White Rice', emoji: '🍚', price: 20 },
    { id: 'brown-rice', name: 'Brown Rice', emoji: '🍙', price: 25 },
    { id: 'garlic-rice', name: 'Garlic Rice', emoji: '🧄🍚', price: 30 },
    { id: 'fried-rice', name: 'Fried Rice', emoji: '🍛', price: 35 },
    { id: 'no-rice', name: 'No Rice', emoji: '🚫', price: 0 },
];
```

### 2. Viand Options (Main Dish)
```typescript
interface ViandOption {
    id: string;
    name: string;
    emoji: string;
    category: 'Meat' | 'Seafood' | 'Vegetarian' | 'None';
    priceRange: { min: number; max: number };
    description: string;
}

const viandOptions: ViandOption[] = [
    // MEAT OPTIONS
    {
        id: 'adobo',
        name: 'Chicken Adobo',
        emoji: '🍗',
        category: 'Meat',
        priceRange: { min: 80, max: 120 },
        description: 'Classic Filipino braised chicken'
    },
    {
        id: 'lechon-kawali',
        name: 'Lechon Kawali',
        emoji: '🥓',
        category: 'Meat',
        priceRange: { min: 100, max: 150 },
        description: 'Crispy fried pork belly'
    },
    {
        id: 'beef-tapa',
        name: 'Beef Tapa',
        emoji: '🥩',
        category: 'Meat',
        priceRange: { min: 120, max: 180 },
        description: 'Marinated beef strips'
    },
    {
        id: 'pork-sisig',
        name: 'Sisig',
        emoji: '🍖',
        category: 'Meat',
        priceRange: { min: 90, max: 140 },
        description: 'Sizzling pork with onions'
    },
    {
        id: 'chicken-inasal',
        name: 'Chicken Inasal',
        emoji: '🍗',
        category: 'Meat',
        priceRange: { min: 85, max: 130 },
        description: 'Grilled marinated chicken'
    },
    
    // SEAFOOD OPTIONS
    {
        id: 'fish-fillet',
        name: 'Fish Fillet',
        emoji: '🐟',
        category: 'Seafood',
        priceRange: { min: 90, max: 140 },
        description: 'Fried or grilled fish'
    },
    {
        id: 'shrimp-tempura',
        name: 'Shrimp Tempura',
        emoji: '🍤',
        category: 'Seafood',
        priceRange: { min: 110, max: 160 },
        description: 'Crispy battered shrimp'
    },
    {
        id: 'bangus',
        name: 'Bangus (Milkfish)',
        emoji: '🐠',
        category: 'Seafood',
        priceRange: { min: 80, max: 120 },
        description: 'Fried or grilled milkfish'
    },
    
    // VEGETARIAN OPTIONS
    {
        id: 'pinakbet',
        name: 'Pinakbet',
        emoji: '🥬',
        category: 'Vegetarian',
        priceRange: { min: 60, max: 90 },
        description: 'Mixed vegetables with shrimp paste'
    },
    {
        id: 'tofu-sisig',
        name: 'Tofu Sisig',
        emoji: '🧈',
        category: 'Vegetarian',
        priceRange: { min: 70, max: 100 },
        description: 'Sizzling tofu alternative'
    },
    {
        id: 'veggie-lumpia',
        name: 'Veggie Lumpia',
        emoji: '🌯',
        category: 'Vegetarian',
        priceRange: { min: 50, max: 80 },
        description: 'Fried vegetable spring rolls'
    },
    
    // NO VIAND OPTION
    {
        id: 'no-viand',
        name: 'No Viand',
        emoji: '🚫',
        category: 'None',
        priceRange: { min: 0, max: 0 },
        description: 'Skip the main dish'
    },
];
```

### 3. Drink Options
```typescript
interface DrinkOption {
    id: string;
    name: string;
    emoji: string;
    category: 'Cold' | 'Hot' | 'Juice' | 'None';
    price: number;
}

const drinkOptions: DrinkOption[] = [
    // COLD DRINKS
    { id: 'iced-tea', name: 'Iced Tea', emoji: '🧋', category: 'Cold', price: 25 },
    { id: 'coke', name: 'Coke', emoji: '🥤', category: 'Cold', price: 30 },
    { id: 'sprite', name: 'Sprite', emoji: '🥤', category: 'Cold', price: 30 },
    { id: 'water', name: 'Water', emoji: '💧', category: 'Cold', price: 15 },
    { id: 'lemonade', name: 'Lemonade', emoji: '🍋', category: 'Cold', price: 35 },
    
    // HOT DRINKS
    { id: 'coffee', name: 'Coffee', emoji: '☕', category: 'Hot', price: 40 },
    { id: 'tea', name: 'Hot Tea', emoji: '🍵', category: 'Hot', price: 30 },
    
    // JUICE
    { id: 'orange-juice', name: 'Orange Juice', emoji: '🍊', category: 'Juice', price: 45 },
    { id: 'mango-juice', name: 'Mango Juice', emoji: '🥭', category: 'Juice', price: 50 },
    { id: 'pineapple-juice', name: 'Pineapple Juice', emoji: '🍍', category: 'Juice', price: 45 },
    
    // NO DRINK
    { id: 'no-drink', name: 'No Drink', emoji: '🚫', category: 'None', price: 0 },
];
```

## 🎨 COMPONENT STRUCTURE

### File Organization
```
resources/js/
├── Components/
│   └── lunch/
│       ├── SlotMachine.tsx          # Main slot machine container
│       ├── SlotReel.tsx              # Individual slot reel component
│       ├── MealSummary.tsx           # Shows selected combination
│       └── SpinButton.tsx            # Spin control buttons
├── lib/
│   └── lunch-data.ts                 # All slot machine data
├── hooks/
│   └── useSlotMachine.ts             # Slot machine logic hook
└── Pages/
    └── Dashboard/
        └── Lunch.tsx                 # Updated lunch page
```

## 🔧 COMPONENT IMPLEMENTATION DETAILS

### 1. SlotReel Component
**Purpose:** Individual spinning slot with animation

**Props:**
```typescript
interface SlotReelProps {
    items: (RiceOption | ViandOption | DrinkOption)[];
    isSpinning: boolean;
    selectedItem: RiceOption | ViandOption | DrinkOption | null;
    onSpinComplete: (item: any) => void;
    slotColor: string; // bg-brutal-green, bg-brutal-orange, bg-brutal-blue
    slotTitle: string; // "RICE", "VIAND", "DRINK"
}
```

**Features:**
- **Spinning animation:** Items scroll vertically with blur effect
- **Duration:** 2-3 seconds with easing
- **Visual states:**
  - Idle: Shows current selection
  - Spinning: Blurred rapid scrolling
  - Stopping: Slow down with bounce effect
- **Overflow hidden:** Only show one item at a time
- **Height:** Fixed height (150px) with centered content

**Animation Logic:**
```typescript
// Pseudo-code for spinning animation
1. Start: Set isSpinning = true
2. Animate: Rapidly cycle through items (50ms intervals)
3. Slow down: Gradually increase interval (50ms → 100ms → 200ms)
4. Stop: Land on random item with bounce effect
5. Complete: Trigger onSpinComplete callback
```

### 2. SlotMachine Component
**Purpose:** Container managing all three slots

**State:**
```typescript
interface SlotMachineState {
    riceSlot: {
        isSpinning: boolean;
        selected: RiceOption | null;
    };
    viandSlot: {
        isSpinning: boolean;
        selected: ViandOption | null;
    };
    drinkSlot: {
        isSpinning: boolean;
        selected: DrinkOption | null;
    };
    isAllSpinning: boolean;
}
```

**Features:**
- **Individual spin buttons:** Each slot has its own spin button
- **Independent spinning:** Each slot spins separately when clicked
- **Confetti trigger:** When all three slots have been spun at least once
- **Sound effects:** Optional spinning sound per slot
- **Visual feedback:** Disabled state when slot is spinning

### 3. MealSummary Component
**Purpose:** Display selected meal combination

**Features:**
- Shows emoji + name for each selection
- Calculates total price
- Displays price range (min-max)
- Shows meal description
- Highlights if "No Rice" or "No Viand" selected
- **Save combination** button (future: save to history)

**Layout:**
```
┌─────────────────────────────────────────┐
│  YOUR MEAL COMBINATION                   │
├─────────────────────────────────────────┤
│  🍚 Garlic Rice                         │
│  🍗 Chicken Adobo                       │
│  🧋 Iced Tea                            │
├─────────────────────────────────────────┤
│  ESTIMATED TOTAL: ₱135-175              │
│                                          │
│  [💾 SAVE THIS COMBO]                   │
└─────────────────────────────────────────┘
```

### 4. useSlotMachine Hook
**Purpose:** Manage slot machine logic and state

**Functions:**
```typescript
interface UseSlotMachine {
    // State
    riceSelection: RiceOption | null;
    viandSelection: ViandOption | null;
    drinkSelection: DrinkOption | null;
    isRiceSpinning: boolean;
    isViandSpinning: boolean;
    isDrinkSpinning: boolean;
    
    // Actions
    spinRice: () => void;
    spinViand: () => void;
    spinDrink: () => void;
    
    // Computed
    totalPrice: { min: number; max: number };
    isComplete: boolean; // All three slots have selections
    hasSpunAll: boolean; // All three slots have been spun at least once
}
```

**Logic:**
```typescript
const spinRice = () => {
    // 1. Set rice slot to spinning
    setIsRiceSpinning(true);
    
    // 2. Animate for 2 seconds
    setTimeout(() => {
        const randomRice = getRandomItem(riceOptions);
        setRiceSelection(randomRice);
        setIsRiceSpinning(false);
        
        // 3. Check if all slots have been spun
        if (viandSelection && drinkSelection) {
            triggerConfetti();
        }
    }, 2000);
};

const spinViand = () => {
    // 1. Set viand slot to spinning
    setIsViandSpinning(true);
    
    // 2. Animate for 2 seconds
    setTimeout(() => {
        const randomViand = getRandomItem(viandOptions);
        setViandSelection(randomViand);
        setIsViandSpinning(false);
        
        // 3. Check if all slots have been spun
        if (riceSelection && drinkSelection) {
            triggerConfetti();
        }
    }, 2000);
};

const spinDrink = () => {
    // 1. Set drink slot to spinning
    setIsDrinkSpinning(true);
    
    // 2. Animate for 2 seconds
    setTimeout(() => {
        const randomDrink = getRandomItem(drinkOptions);
        setDrinkSelection(randomDrink);
        setIsDrinkSpinning(false);
        
        // 3. Check if all slots have been spun
        if (riceSelection && viandSelection) {
            triggerConfetti();
        }
    }, 2000);
};
```

## 🎬 ANIMATION SPECIFICATIONS

### Spinning Animation
```css
@keyframes slot-spin {
    0% { transform: translateY(0); }
    100% { transform: translateY(-100%); }
}

.slot-spinning {
    animation: slot-spin 0.1s linear infinite;
    filter: blur(2px);
}

.slot-stopping {
    animation: slot-spin 0.3s ease-out;
    filter: blur(0);
}
```

### Slot Reel Visual Effect
```typescript
// Create illusion of continuous spinning
// Show 5 items stacked vertically, animate translateY
// When stopping, snap to center item with spring animation

const SlotReelVisual = () => {
    return (
        <div className="slot-container overflow-hidden h-[150px]">
            <div className="slot-items flex flex-col">
                {/* Show 5 items for spinning effect */}
                {displayItems.map((item, index) => (
                    <div key={index} className="slot-item h-[150px] flex items-center justify-center">
                        <span className="text-6xl">{item.emoji}</span>
                        <span className="text-xl font-black">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
```

## 🎨 COLOR SCHEME

### Slot Colors (Neo-Brutalist)
- **Rice Slot:** `bg-brutal-green` (Green - natural, grain)
- **Viand Slot:** `bg-brutal-orange` (Orange - warm, main dish)
- **Drink Slot:** `bg-brutal-blue` (Blue - cool, refreshing)

### Button Colors
- **Individual Spin Buttons:** `bg-brutal-purple` (Purple - primary action per slot)
- **Disabled Spin:** `bg-gray-300` with `opacity-50` (When spinning)
- **Save Combo:** `bg-brutal-yellow` (Yellow - save action)

## 🎊 CONFETTI CONFIGURATION

### Trigger Conditions
- Fires when all three slots have selections (user has spun all three at least once)
- Duration: 2 seconds (moderate celebration)
- Particle count: 50-70 particles total
- Only triggers once per complete combination

### Confetti Pattern
```typescript
const triggerSlotConfetti = () => {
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
};
```

## 🔊 SOUND EFFECTS (OPTIONAL)

### Sound Files Needed
```
public/sounds/
├── slot-spin.mp3        # Spinning sound (looping)
├── slot-stop.mp3        # Individual slot stop sound
└── slot-complete.mp3    # All slots complete sound
```

### Sound Logic
```typescript
// Play spinning sound when a slot starts
const playSpinSound = () => {
    const audio = new Audio('/sounds/slot-spin.mp3');
    audio.play();
};

// Play stop sound when slot stops
const playStopSound = () => {
    const audio = new Audio('/sounds/slot-stop.mp3');
    audio.play();
};

// Play completion sound when all three slots have selections
const playCompleteSound = () => {
    const audio = new Audio('/sounds/slot-complete.mp3');
    audio.play();
};
```

## 📱 RESPONSIVE DESIGN

### Desktop (lg and above)
```
┌─────────────────────────────────────────────────┐
│  [Rice Slot]  [Viand Slot]  [Drink Slot]       │
│  Side by side, equal width                      │
│  Each with spin button below                    │
└─────────────────────────────────────────────────┘
```

### Mobile (sm and below)
```
┌─────────────────┐
│   [Rice Slot]   │
│   [🎰 SPIN]     │
│                 │
│  [Viand Slot]   │
│   [🎰 SPIN]     │
│                 │
│  [Drink Slot]   │
│   [🎰 SPIN]     │
└─────────────────┘
Stacked vertically with individual spin buttons
```

## 🎯 USER INTERACTIONS

### Primary Flow
1. **Page Load:** All slots show "?" or empty state
2. **User clicks "SPIN" on Rice slot:** Rice slot starts spinning
3. **Rice slot stops:** Shows random rice selection (2s animation)
4. **User clicks "SPIN" on Viand slot:** Viand slot starts spinning
5. **Viand slot stops:** Shows random viand selection (2s animation)
6. **User clicks "SPIN" on Drink slot:** Drink slot starts spinning
7. **Drink slot stops:** Shows random drink selection (2s animation)
8. **Confetti celebration:** Brief confetti when all three have selections
9. **Summary updates:** Shows complete combination and total price
10. **User can:**
    - Re-spin any individual slot
    - Save combination (future feature)

### Secondary Interactions
- **Individual spin buttons:** Below each slot, always visible
- **Hover effects:** Brutal-hover on all spin buttons
- **Disabled state:** Button disabled while that specific slot is spinning
- **Loading state:** Show spinning animation on active slot only
- **Re-spin anytime:** User can re-spin any slot independently

## 🧪 TESTING CHECKLIST

### Functionality Tests
- [ ] Spin each slot individually
- [ ] Each slot spins independently without affecting others
- [ ] Random selection works correctly per slot
- [ ] No duplicate consecutive selections per slot
- [ ] Price calculation updates after each spin
- [ ] Confetti triggers only when all three slots have selections
- [ ] Animations smooth and performant per slot
- [ ] Responsive on mobile and desktop
- [ ] Can re-spin individual slots anytime

### Edge Cases
- [ ] Rapid clicking on same slot doesn't break state
- [ ] Clicking different slots simultaneously works correctly
- [ ] "No Rice" + "No Viand" combination handled
- [ ] All slots show "No X" simultaneously
- [ ] Price shows ₱0 when all "No" options selected
- [ ] Animation doesn't lag on slower devices
- [ ] Confetti only fires once per complete combination
- [ ] Re-spinning a slot doesn't re-trigger confetti

## 📊 IMPLEMENTATION PHASES

### Phase 1: Data Setup (15 min)
1. Create `lunch-data.ts` with all options
2. Define TypeScript interfaces
3. Export data arrays

### Phase 2: Core Components (45 min)
1. Create `SlotReel.tsx` with spinning animation
2. Create `SlotMachine.tsx` container
3. Create `MealSummary.tsx` display
4. Create `SpinButton.tsx` controls

### Phase 3: Hook Logic (30 min)
1. Create `useSlotMachine.ts` hook
2. Implement spin logic
3. Add staggered timing
4. Calculate price totals

### Phase 4: Integration (20 min)
1. Update `Lunch.tsx` page
2. Replace `LunchSection` with `SlotMachine`
3. Test all interactions
4. Add confetti integration

### Phase 5: Polish (20 min)
1. Fine-tune animations
2. Add sound effects (optional)
3. Responsive testing
4. Final styling adjustments

**Total Estimated Time:** 2-2.5 hours

## 🚀 FUTURE ENHANCEMENTS

### Phase 2 Features (Post-MVP)
- **Save combinations:** Store favorite meals to localStorage
- **Meal history:** Show last 5 spun combinations
- **Filters:** Filter viands by category (Meat/Seafood/Vegetarian)
- **Budget mode:** Only show options within price range
- **Nutritional info:** Add calories, protein, carbs
- **Share combination:** Generate shareable link/image
- **Daily special:** Highlight recommended combination
- **Combo suggestions:** "People also liked..." based on selection

## 💡 TECHNICAL CONSIDERATIONS

### Performance
- **Memoization:** Use `useMemo` for price calculations
- **Debouncing:** Prevent rapid spin clicks
- **Animation optimization:** Use CSS transforms (GPU accelerated)
- **Lazy loading:** Load sound files on first interaction

### Accessibility
- **Keyboard navigation:** Tab through spin buttons
- **Screen reader:** Announce selections and prices
- **Reduced motion:** Respect `prefers-reduced-motion`
- **Focus indicators:** Clear focus states on buttons

### State Management
- **Local state:** Use `useState` for slot selections
- **Custom hook:** Encapsulate logic in `useSlotMachine`
- **No global state needed:** Self-contained component

## 📝 NOTES

### Design Philosophy
- **Fun and engaging:** Slot machine adds gamification
- **Quick decision making:** Removes choice paralysis
- **Filipino context:** Local food options and prices in PHP
- **Neo-brutalist aesthetic:** Consistent with app design
- **Mobile-first:** Works great on phones

### Why Slot Machine?
1. **Eliminates decision fatigue:** Random selection is fun
2. **Gamification:** Makes lunch planning entertaining
3. **Discovery:** Users try combinations they wouldn't normally pick
4. **Visual appeal:** Animated slots are eye-catching
5. **Shareability:** Fun to show friends your "lucky" meal

---

## ✅ READY TO IMPLEMENT

This plan provides:
- ✅ Complete data structure
- ✅ Component architecture
- ✅ Animation specifications
- ✅ Interaction flows
- ✅ Responsive design
- ✅ Implementation phases
- ✅ Testing checklist

**Next Step:** Begin Phase 1 - Create `lunch-data.ts` with all food options.
