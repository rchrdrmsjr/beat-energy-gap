# 🖼️ LUNCH SLOT MACHINE - IMAGE UPDATE PLAN

## 📋 OVERVIEW

Replace emoji-based slot machine with **actual food images** from the `public/images/` folder. Update data to match only available images and modify display to show pictures instead of emojis.

## 📁 AVAILABLE IMAGES

### Rice Images (2 items)
```
public/images/rice/
├── camel-cigarettes.jpg  ❌ (Not food - ignore)
└── rice.png              ✅ (Use this)
```

### Viand Images (4 items)
```
public/images/viand/
├── kikiam.jpg            ✅
├── pares.jpg             ✅
├── rice-chicken.png      ✅
└── siomai-karton.jpg     ✅
```

### Drink Images (3 items)
```
public/images/drinks/
├── ice-coffee.jpg        ✅
├── sting.jpg             ✅
└── water.jpg             ✅
```

## 🎯 NEW DATA STRUCTURE

### Updated Interfaces

```typescript
// Rice Options Interface (UPDATED)
export interface RiceOption {
    id: string;
    name: string;
    image: string;      // Changed from emoji to image path
    price: number;
}

// Viand Options Interface (UPDATED)
export interface ViandOption {
    id: string;
    name: string;
    image: string;      // Changed from emoji to image path
    category: 'Meat' | 'Seafood' | 'Vegetarian' | 'None';
    priceRange: { min: number; max: number };
    description: string;
}

// Drink Options Interface (UPDATED)
export interface DrinkOption {
    id: string;
    name: string;
    image: string;      // Changed from emoji to image path
    category: 'Cold' | 'Hot' | 'Juice' | 'None';
    price: number;
}
```

### New Rice Options (2 items)

```typescript
export const riceOptions: RiceOption[] = [
    {
        id: 'rice',
        name: 'Rice',
        image: '/images/rice/rice.png',
        price: 20
    },
    {
        id: 'no-rice',
        name: 'No Rice',
        image: '', // Empty - will show placeholder
        price: 0
    },
];
```

### New Viand Options (5 items - 4 images + No Viand)

```typescript
export const viandOptions: ViandOption[] = [
    {
        id: 'kikiam',
        name: 'Kikiam',
        image: '/images/viand/kikiam.jpg',
        category: 'Meat',
        priceRange: { min: 30, max: 50 },
        description: 'Filipino street food favorite'
    },
    {
        id: 'pares',
        name: 'Pares',
        image: '/images/viand/pares.jpg',
        category: 'Meat',
        priceRange: { min: 60, max: 80 },
        description: 'Braised beef with garlic rice'
    },
    {
        id: 'rice-chicken',
        name: 'Rice & Chicken',
        image: '/images/viand/rice-chicken.png',
        category: 'Meat',
        priceRange: { min: 70, max: 100 },
        description: 'Classic chicken with rice combo'
    },
    {
        id: 'siomai',
        name: 'Siomai',
        image: '/images/viand/siomai-karton.jpg',
        category: 'Meat',
        priceRange: { min: 25, max: 40 },
        description: 'Steamed pork dumplings'
    },
    {
        id: 'no-viand',
        name: 'No Viand',
        image: '', // Empty - will show placeholder
        category: 'None',
        priceRange: { min: 0, max: 0 },
        description: 'Skip the main dish'
    },
];
```

### New Drink Options (4 items - 3 images + No Drink)

```typescript
export const drinkOptions: DrinkOption[] = [
    {
        id: 'ice-coffee',
        name: 'Iced Coffee',
        image: '/images/drinks/ice-coffee.jpg',
        category: 'Cold',
        price: 40
    },
    {
        id: 'sting',
        name: 'Sting Energy Drink',
        image: '/images/drinks/sting.jpg',
        category: 'Cold',
        price: 25
    },
    {
        id: 'water',
        name: 'Water',
        image: '/images/drinks/water.jpg',
        category: 'Cold',
        price: 15
    },
    {
        id: 'no-drink',
        name: 'No Drink',
        image: '', // Empty - will show placeholder
        category: 'None',
        price: 0
    },
];
```

## 🎨 COMPONENT UPDATES

### 1. Update `lunch-data.ts`

**Changes:**
- Replace `emoji: string` with `image: string` in all interfaces
- Update all data arrays to use only available images
- Remove all items that don't have corresponding images
- Keep "No X" options with empty image strings

### 2. Update `SlotReel.tsx`

**Changes to Display Logic:**

```typescript
// BEFORE (Emoji Display)
<div className="text-7xl mb-3">{selectedItem.emoji}</div>

// AFTER (Image Display)
{selectedItem.image ? (
    <img 
        src={selectedItem.image} 
        alt={selectedItem.name}
        className="w-32 h-32 object-cover border-3 border-black shadow-brutal-sm"
    />
) : (
    <div className="w-32 h-32 flex items-center justify-center border-3 border-black bg-gray-100">
        <span className="text-5xl text-gray-400">🚫</span>
    </div>
)}
```

**Spinning State Update:**

```typescript
// BEFORE (Emoji in spinning)
<div className="text-6xl">
    {displayItems[currentIndex].emoji || '❓'}
</div>

// AFTER (Image in spinning)
{displayItems[currentIndex].image ? (
    <img 
        src={displayItems[currentIndex].image} 
        alt={displayItems[currentIndex].name}
        className="w-24 h-24 object-cover border-3 border-black"
    />
) : (
    <div className="text-6xl">❓</div>
)}
```

**Empty State Update:**

```typescript
// Keep as is - shows question mark placeholder
<div className="text-7xl text-gray-300">❓</div>
```

### 3. Update `MealSummary.tsx`

**Changes to Meal Items Display:**

```typescript
// BEFORE (Emoji)
<span className="text-3xl">{riceSelection?.emoji}</span>

// AFTER (Image)
{riceSelection?.image ? (
    <img 
        src={riceSelection.image} 
        alt={riceSelection.name}
        className="w-16 h-16 object-cover border-2 border-black"
    />
) : (
    <span className="text-3xl">🚫</span>
)}
```

**Apply same pattern for viand and drink selections**

### 4. Update Helper Functions

**Remove emoji-related functions:**
- Remove any `getEmoji()` functions
- Update `getItemName()` to handle image-based items
- Keep price calculation functions as-is

## 📐 IMAGE STYLING SPECIFICATIONS

### Slot Reel Display (Selected State)
```css
.slot-image-large {
    width: 128px;        /* w-32 */
    height: 128px;       /* h-32 */
    object-fit: cover;   /* Maintain aspect ratio, crop if needed */
    border: 3px solid black;
    box-shadow: 4px 4px 0px #000000;
}
```

### Slot Reel Display (Spinning State)
```css
.slot-image-spinning {
    width: 96px;         /* w-24 */
    height: 96px;        /* h-24 */
    object-fit: cover;
    border: 3px solid black;
    filter: blur(2px);   /* Blur during spinning */
}
```

### Meal Summary Display
```css
.summary-image {
    width: 64px;         /* w-16 */
    height: 64px;        /* h-16 */
    object-fit: cover;
    border: 2px solid black;
}
```

### Placeholder for "No X" Options
```css
.no-option-placeholder {
    width: 128px;
    height: 128px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 3px solid black;
    background-color: #F5F5F5;
}
```

## 🔄 MIGRATION STEPS

### Step 1: Update Data File (15 min)
1. Open `resources/js/lib/lunch-data.ts`
2. Change all `emoji: string` to `image: string` in interfaces
3. Replace rice options array (2 items)
4. Replace viand options array (5 items)
5. Replace drink options array (4 items)
6. Verify all image paths start with `/images/`

### Step 2: Update SlotReel Component (20 min)
1. Open `resources/js/Components/lunch/SlotReel.tsx`
2. Update selected state to show `<img>` instead of emoji
3. Update spinning state to show `<img>` instead of emoji
4. Add conditional rendering for empty images (No X options)
5. Add proper image styling classes
6. Test image loading

### Step 3: Update MealSummary Component (15 min)
1. Open `resources/js/Components/lunch/MealSummary.tsx`
2. Replace emoji spans with `<img>` tags
3. Add conditional rendering for empty images
4. Update styling for smaller summary images
5. Test layout with images

### Step 4: Remove Emoji References (10 min)
1. Search for any remaining `emoji` references
2. Update or remove helper functions
3. Clean up unused code
4. Update TypeScript types if needed

### Step 5: Testing (15 min)
1. Test each slot individually
2. Verify images load correctly
3. Test spinning animation with images
4. Test "No X" options show placeholder
5. Test meal summary displays images
6. Test responsive layout
7. Verify all image paths are correct

**Total Time:** ~1.5 hours

## 🎯 EXPECTED RESULTS

### Before (Emoji-based)
```
┌──────────┐
│  RICE    │
├──────────┤
│          │
│    🍚    │
│  ₱30     │
└──────────┘
```

### After (Image-based)
```
┌──────────┐
│  RICE    │
├──────────┤
│          │
│  [IMG]   │  ← Actual rice.png image
│  ₱20     │
└──────────┘
```

## 📊 DATA COMPARISON

### Before
- Rice: 5 options (all emoji)
- Viand: 12 options (all emoji)
- Drink: 11 options (all emoji)
- **Total: 28 options**

### After
- Rice: 2 options (1 image + 1 no-rice)
- Viand: 5 options (4 images + 1 no-viand)
- Drink: 4 options (3 images + 1 no-drink)
- **Total: 11 options**

## ⚠️ IMPORTANT NOTES

### Image Requirements
- ✅ All images already exist in `public/images/`
- ✅ Images are in correct folders (rice/, viand/, drinks/)
- ✅ Image paths use `/images/` prefix (public folder)
- ✅ No need to add new images

### Handling "No X" Options
- Keep "No Rice", "No Viand", "No Drink" options
- Use empty string for image path
- Show 🚫 emoji or gray placeholder box
- Price remains 0

### Image Loading
- Use `<img>` tag with `src` attribute
- Add `alt` text for accessibility
- Use `object-fit: cover` to maintain aspect ratio
- Add loading states if needed (optional)

### Styling Consistency
- Maintain neo-brutalist design (thick borders, shadows)
- Keep color scheme (green/orange/blue slots)
- Ensure images fit within slot dimensions
- Add border and shadow to images

## 🧪 TESTING CHECKLIST

- [ ] All rice images load correctly
- [ ] All viand images load correctly
- [ ] All drink images load correctly
- [ ] "No X" options show placeholder
- [ ] Spinning animation works with images
- [ ] Images maintain aspect ratio
- [ ] Images have proper borders and shadows
- [ ] Meal summary shows images correctly
- [ ] Responsive layout works with images
- [ ] Price calculation still accurate
- [ ] Confetti still triggers correctly
- [ ] No console errors for missing images

## 🚀 IMPLEMENTATION ORDER

1. ✅ **Plan created** (this document)
2. ⏳ **Update lunch-data.ts** - Replace all data
3. ⏳ **Update SlotReel.tsx** - Image display logic
4. ⏳ **Update MealSummary.tsx** - Summary images
5. ⏳ **Test and verify** - All functionality works
6. ⏳ **Build and deploy** - Production ready

---

## 📝 SUMMARY

**Goal**: Replace emoji-based slot machine with actual food images

**Changes**:
- Data: 28 options → 11 options (only items with images)
- Display: Emoji → `<img>` tags
- Styling: Add image-specific CSS classes
- Maintain: All functionality, animations, confetti

**Result**: More realistic and visually appealing lunch slot machine using actual food photos from the available image folders.

---

**Status**: READY TO IMPLEMENT
**Next Step**: Update `lunch-data.ts` with new data structure
