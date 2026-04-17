# Dashboard Layout Implementation Plan

**Theme:** Soft Wellness with Professional Colors  
**Layout:** All-in-one single card with tabs/sections  
**Responsive:** Desktop + Mobile  
**Component Base:** shadcn/ui (customized)

---

## 🎨 Design System

### Color Palette (Soft Wellness)

```css
/* Primary Colors */
--wellness-green: #A8D5BA    /* Soft sage green - calm, growth */
--wellness-blue: #B4D4E1     /* Calm sky blue - trust, peace */
--wellness-orange: #F4C2A0   /* Warm peach - energy, warmth */
--wellness-purple: #D4C5E8   /* Soft lavender - balance */

/* Neutral Base */
--bg-primary: #FAFBFC        /* Off-white background */
--bg-card: #FFFFFF           /* Pure white cards */
--text-primary: #2D3748      /* Soft dark gray */
--text-secondary: #718096    /* Medium gray */
--border-soft: #E2E8F0       /* Light gray borders */

/* Accent States */
--success: #81C784            /* Soft green */
--warning: #FFB74D            /* Soft amber */
--info: #64B5F6               /* Soft blue */
```

### Typography
- **Headings:** Geist Variable (already installed), 600-700 weight
- **Body:** Geist Variable, 400-500 weight
- **Sizes:** 
  - H1: 2rem (32px)
  - H2: 1.5rem (24px)
  - H3: 1.25rem (20px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

### Spacing & Borders
- **Border Radius:** 
  - Cards: 16px (soft, welcoming)
  - Buttons: 12px
  - Small elements: 8px
- **Shadows:** Soft, subtle
  - Card: `0 2px 8px rgba(0, 0, 0, 0.06)`
  - Hover: `0 4px 12px rgba(0, 0, 0, 0.08)`
- **Padding:**
  - Card: 24px (desktop), 16px (mobile)
  - Sections: 16px
  - Buttons: 12px 24px

---

## 📐 Layout Structure

### Main Dashboard Layout

```
┌─────────────────────────────────────────────────┐
│  Header (Welcome + Date)                        │
│  "Good morning, Richard" | April 17, 2026       │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  Main Wellness Card                             │
│  ┌───────────────────────────────────────────┐  │
│  │ Tabs: Focus | Pomodoro | Break | Lunch   │  │
│  └───────────────────────────────────────────┘  │
│                                                  │
│  [Active Tab Content]                           │
│                                                  │
│  - Focus: Daily motivation message              │
│  - Pomodoro: Timer with controls                │
│  - Break: Next break reminder                   │
│  - Lunch: Meal suggestion generator             │
│                                                  │
└─────────────────────────────────────────────────┘
```

### Responsive Breakpoints
- **Desktop:** 1024px+ (tabs horizontal)
- **Tablet:** 768px-1023px (tabs horizontal, smaller padding)
- **Mobile:** <768px (tabs as dropdown or vertical pills)

---

## 🧩 Component Structure

### File Organization

```
resources/js/
├── Pages/
│   └── Dashboard.tsx              # Main dashboard page
├── Components/
│   ├── wellness/
│   │   ├── WellnessCard.tsx       # Main card container
│   │   ├── WellnessTabs.tsx       # Tab navigation
│   │   ├── FocusSection.tsx       # Daily focus reminder
│   │   ├── PomodoroSection.tsx    # Timer component
│   │   ├── BreakSection.tsx       # Break reminder
│   │   └── LunchSection.tsx       # Meal suggestion
│   ├── ui/
│   │   ├── button.tsx             # shadcn (customize)
│   │   ├── card.tsx               # shadcn (customize)
│   │   ├── tabs.tsx               # shadcn (customize)
│   │   └── badge.tsx              # shadcn (add if needed)
│   └── layout/
│       └── WellnessHeader.tsx     # Welcome header
└── lib/
    ├── utils.ts                   # shadcn utils
    └── wellness-data.ts           # Static data (meals, messages)
```

---

## 📋 Implementation Steps

### Phase 1: Setup & Styling (45 min)

#### Step 1.1: Update Tailwind Config (10 min)
- [x] Add custom wellness colors to `tailwind.config.js`
- [x] Add custom border radius values
- [x] Add custom shadow utilities
- [x] Test color variables work

#### Step 1.2: Update CSS Variables (10 min)
- [x] Modify `resources/css/app.css` with wellness theme
- [x] Add light/dark mode wellness colors
- [x] Test in browser

#### Step 1.3: Customize shadcn Components (25 min)
- [x] Install tabs component
- [x] Install card component  
- [x] Install badge component
- [x] Update button styling (using Nova preset - already wellness-friendly)
- [x] Test components render correctly

---

### Phase 2: Layout Structure (1 hour)

#### Step 2.1: Create Dashboard Page (20 min)
- [x] Create `resources/js/Pages/Dashboard.tsx`
- [x] Add Inertia page wrapper
- [x] Add basic layout structure
- [x] Add responsive container

#### Step 2.2: Create Wellness Header (15 min)
- [x] Create `WellnessHeader.tsx`
- [x] Add greeting logic (Good morning/afternoon/evening)
- [x] Add current date display
- [x] Add user name (from auth)
- [x] Style with wellness colors

#### Step 2.3: Create Main Wellness Card (25 min)
- [x] Create `WellnessCard.tsx` container
- [x] Add card styling (rounded, shadow, padding)
- [x] Make responsive (desktop/mobile padding)
- [x] Test card renders on dashboard

---

### Phase 3: Tab Navigation (45 min)

#### Step 3.1: Create Tab Component (20 min)
- [x] Create `WellnessTabs.tsx`
- [x] Use shadcn Tabs component as base
- [x] Add 4 tabs: Focus, Pomodoro, Break, Lunch
- [x] Style tabs with wellness colors
- [x] Add icons to each tab (lucide-react)

#### Step 3.2: Make Tabs Responsive (15 min)
- [x] Desktop: Horizontal tabs with labels
- [x] Mobile: Icons only (labels hidden on small screens)
- [x] Test tab switching works
- [x] Add smooth transitions

#### Step 3.3: Tab State Management (10 min)
- [x] Add tab state (handled by shadcn Tabs)
- [x] Add tab change handlers
- [x] Test tab content switches correctly

---

### Phase 4: Section Components (Stubs) (30 min)

#### Step 4.1: Create Section Stubs (30 min)
- [x] Create `FocusSection.tsx` (with placeholder content)
- [x] Create `PomodoroSection.tsx` (with timer UI)
- [x] Create `BreakSection.tsx` (with break reminder)
- [x] Create `LunchSection.tsx` (with meal card)
- [x] Add basic styling to each
- [x] Wire up to tabs
- [x] Test all tabs show their sections

---

### Phase 5: Responsive Testing (30 min)

#### Step 5.1: Desktop Testing (10 min)
- [x] Test on 1920px viewport
- [x] Test on 1440px viewport
- [x] Check spacing and alignment
- [x] Verify all components render correctly

#### Step 5.2: Tablet Testing (10 min)
- [x] Test on 768px viewport
- [x] Check tab layout (horizontal with labels)
- [x] Check card padding
- [x] Verify button layouts

#### Step 5.3: Mobile Testing (10 min)
- [x] Test on 375px viewport (iPhone)
- [x] Test on 414px viewport (Android)
- [x] Check header wraps correctly
- [x] Check tabs are usable (icons only)
- [x] Verify buttons stack vertically
- [x] Check text sizes scale appropriately
- [x] Ensure no horizontal scroll

---

## 🎯 Success Criteria

### Visual Quality
- [ ] Soft, calming color palette applied
- [ ] Rounded corners on all cards (16px)
- [ ] Subtle shadows (no harsh edges)
- [ ] Professional typography hierarchy
- [ ] Consistent spacing throughout

### Functionality
- [ ] Dashboard page loads without errors
- [ ] Header shows correct greeting and date
- [ ] All 4 tabs are clickable
- [ ] Tab content switches smoothly
- [ ] No console errors

### Responsiveness
- [ ] Works on desktop (1024px+)
- [ ] Works on tablet (768px-1023px)
- [ ] Works on mobile (375px+)
- [ ] No horizontal scroll
- [ ] Touch-friendly on mobile

---

## 🚀 Quick Start Commands

```bash
# Install any missing shadcn components
npx shadcn@latest add tabs
npx shadcn@latest add badge

# Start dev server
npm run dev

# In another terminal, start Laravel
php artisan serve
```

---

## 📦 Dependencies Needed

### Already Installed
- ✅ shadcn/ui
- ✅ lucide-react (for icons)
- ✅ Tailwind CSS
- ✅ Geist font

### To Add (if needed)
- `date-fns` or use native Date (for date formatting)
- No additional packages needed for Phase 1-5

---

## 🎨 Icon Suggestions (lucide-react)

- **Focus Tab:** `Target` or `Sparkles`
- **Pomodoro Tab:** `Timer` or `Clock`
- **Break Tab:** `Coffee` or `Heart`
- **Lunch Tab:** `Utensils` or `Apple`

---

## ⚠️ Potential Issues & Solutions

### Issue 1: Tabs not switching smoothly
**Solution:** Use CSS transitions on tab content, add fade-in animation

### Issue 2: Mobile tabs too cramped
**Solution:** Switch to vertical pill layout or use a select dropdown

### Issue 3: Colors look too bright
**Solution:** Reduce saturation by 10-15%, increase lightness

### Issue 4: Card feels too small on desktop
**Solution:** Set max-width: 1200px and center with mx-auto

### Issue 5: Responsive breakpoints not working
**Solution:** Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:)

---

## 📊 Time Estimate Breakdown

| Phase | Task | Time |
|-------|------|------|
| 1 | Setup & Styling | 45 min |
| 2 | Layout Structure | 60 min |
| 3 | Tab Navigation | 45 min |
| 4 | Section Stubs | 30 min |
| 5 | Responsive Testing | 30 min |
| **Total** | **Dashboard Layout Complete** | **3h 30min** |

---

## 🎬 Next Steps After This Phase

1. ✅ Dashboard layout complete
2. 🔄 Implement Focus Section (static messages)
3. 🔄 Implement Pomodoro Timer (interactive)
4. 🔄 Implement Break Reminder (static)
5. 🔄 Implement Lunch Suggestion (interactive)
6. 🔄 Polish and demo prep

---

## 📝 Notes

- Keep all styling in Tailwind classes (avoid custom CSS files)
- Use shadcn components as base, customize with Tailwind
- Test on real devices if possible (not just browser DevTools)
- Take screenshots at each phase for demo/presentation
- Commit after each phase completes

---

**Ready to start implementation?** 
Say "start Phase 1" and I'll begin with the styling setup!
