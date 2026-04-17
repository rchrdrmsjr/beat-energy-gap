# 🕐 Custom Timer Feature - Implementation Plan

**Goal:** Add ability to customize pomodoro timer duration  
**Time Estimate:** 45 minutes - 1 hour  
**Priority:** MEDIUM (Nice-to-have enhancement)  
**Status:** Planning

---

## 📊 Current Implementation Analysis

### ✅ What We Have:
- Fixed 25-minute timer (hardcoded)
- Timer state management working
- Start/Pause/Reset functionality
- Session counter
- Confetti on completion
- Auto-reset to 25 minutes after completion

### ❌ What's Missing:
- No way to change timer duration
- Hardcoded `25 * 60` in multiple places
- No preset options (15 min, 25 min, 45 min, etc.)
- No custom input for arbitrary durations

---

## 🎯 Feature Requirements

### User Stories:
1. **As a user**, I want to select from preset timer durations (15, 25, 45 minutes)
2. **As a user**, I want to see which duration is currently selected
3. **As a user**, I want to change duration only when timer is stopped
4. **As a user**, I want the timer to reset to the selected duration after completion

### Functional Requirements:
- ✅ Preset durations: 15, 25, 45 minutes
- ✅ Visual indication of selected duration
- ✅ Disable duration change when timer is running
- ✅ Reset to selected duration (not always 25 min)
- ✅ Maintain session counter across duration changes
- ✅ Confetti works for all durations

### Non-Functional Requirements:
- ✅ Clean UI (doesn't clutter the interface)
- ✅ Mobile-friendly (works on small screens)
- ✅ Consistent with wellness theme
- ✅ No breaking changes to existing functionality

---

## 🎨 Design Options

### **Option A: Preset Buttons (Recommended)**
**Layout:** Horizontal row of duration buttons above timer

**Pros:**
- Simple and clear
- Easy to implement
- Mobile-friendly
- No complex UI

**Cons:**
- Limited to preset durations
- Takes up vertical space

**UI Mockup:**
```
┌─────────────────────────────────────┐
│  [15 min] [25 min] [45 min]        │ ← Duration selector
│                                     │
│           25:00                     │ ← Timer display
│        Focus Session                │
│                                     │
│    [Start] [Reset]                  │ ← Controls
└─────────────────────────────────────┘
```

---

### **Option B: Dropdown Menu**
**Layout:** Dropdown above or below timer

**Pros:**
- Compact
- Can add more durations easily
- Professional look

**Cons:**
- Requires more clicks
- Less discoverable
- Needs shadcn Select component

**UI Mockup:**
```
┌─────────────────────────────────────┐
│  Duration: [25 minutes ▼]          │ ← Dropdown
│                                     │
│           25:00                     │ ← Timer display
│        Focus Session                │
│                                     │
│    [Start] [Reset]                  │ ← Controls
└─────────────────────────────────────┘
```

---

### **Option C: Custom Input + Presets**
**Layout:** Input field with preset quick buttons

**Pros:**
- Maximum flexibility
- Can set any duration
- Power user friendly

**Cons:**
- More complex UI
- Validation needed
- Overkill for MVP

**UI Mockup:**
```
┌─────────────────────────────────────┐
│  [15] [25] [45]  Custom: [__] min  │ ← Presets + Input
│                                     │
│           25:00                     │ ← Timer display
│        Focus Session                │
│                                     │
│    [Start] [Reset]                  │ ← Controls
└─────────────────────────────────────┘
```

---

## 📋 Recommended Approach: Option A (Preset Buttons)

**Why:**
- Simplest to implement (45 min)
- Clean and intuitive UI
- Mobile-friendly
- Matches hackathon time constraints
- No new dependencies needed

**Preset Durations:**
- 15 minutes (Short focus)
- 25 minutes (Classic pomodoro) ← Default
- 45 minutes (Deep work)

---

## 🛠️ Implementation Plan - Option A

### Step 1: Add Duration State (5 min)

**New State Variables:**
```typescript
const [selectedDuration, setSelectedDuration] = useState(25); // in minutes
const [defaultDuration, setDefaultDuration] = useState(25 * 60); // in seconds
```

**Update Existing State:**
```typescript
// Change from:
const [timeLeft, setTimeLeft] = useState(25 * 60);

// To:
const [timeLeft, setTimeLeft] = useState(defaultDuration);
```

---

### Step 2: Create Duration Selector Component (15 min)

**Preset Options:**
```typescript
const durationOptions = [
  { label: '15 min', value: 15, description: 'Quick focus' },
  { label: '25 min', value: 25, description: 'Classic' },
  { label: '45 min', value: 45, description: 'Deep work' },
];
```

**Duration Button Component:**
```typescript
<div className="flex gap-2 justify-center mb-4">
  {durationOptions.map((option) => (
    <Button
      key={option.value}
      variant={selectedDuration === option.value ? 'default' : 'outline'}
      size="sm"
      onClick={() => handleDurationChange(option.value)}
      disabled={isRunning}
      className={`
        transition-all duration-200
        ${selectedDuration === option.value 
          ? 'bg-wellness-blue text-white' 
          : 'border-wellness-blue/30 text-wellness-blue hover:bg-wellness-blue/10'
        }
        ${isRunning ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
      `}
    >
      {option.label}
    </Button>
  ))}
</div>
```

---

### Step 3: Handle Duration Changes (10 min)

**Duration Change Handler:**
```typescript
const handleDurationChange = (minutes: number) => {
  if (isRunning) return; // Prevent change while running
  
  const seconds = minutes * 60;
  setSelectedDuration(minutes);
  setDefaultDuration(seconds);
  setTimeLeft(seconds);
  setShowCompletion(false);
};
```

**Update Reset Handler:**
```typescript
const handleReset = () => {
  setIsRunning(false);
  setIsPaused(false);
  setTimeLeft(defaultDuration); // Use selected duration, not hardcoded 25
  setShowCompletion(false);
};
```

**Update Timer Completion:**
```typescript
// In useEffect, change from:
return 25 * 60;

// To:
return defaultDuration;
```

---

### Step 4: Update UI Layout (10 min)

**New Component Structure:**
```typescript
return (
  <div className="flex min-h-[300px] flex-col items-center justify-center space-y-6 px-4">
    {/* Duration Selector - NEW */}
    <div className="flex gap-2 justify-center">
      {/* Duration buttons here */}
    </div>

    {/* Timer Display */}
    <div className="text-center">
      {/* Existing timer display */}
    </div>

    {/* Timer Controls */}
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {/* Existing controls */}
    </div>

    {/* Session Info */}
    <div className="mt-4 text-center">
      {/* Existing session counter */}
    </div>
  </div>
);
```

---

### Step 5: Add Visual Feedback (5 min)

**Disabled State Styling:**
```typescript
// When timer is running, show disabled state on duration buttons
disabled={isRunning}
className={`... ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
```

**Active Duration Indicator:**
```typescript
// Selected duration has solid background
variant={selectedDuration === option.value ? 'default' : 'outline'}
```

---

## 🎨 Styling Details

### Duration Button Styles:

**Selected (Active):**
```typescript
className="bg-wellness-blue text-white border-2 border-wellness-blue"
```

**Unselected (Inactive):**
```typescript
className="bg-transparent text-wellness-blue border-2 border-wellness-blue/30 hover:bg-wellness-blue/10"
```

**Disabled (Timer Running):**
```typescript
className="opacity-50 cursor-not-allowed"
```

### Button Sizes:
- Desktop: `size="sm"` (compact)
- Mobile: Same size (fits in one row)

### Spacing:
- Gap between buttons: `gap-2` (8px)
- Margin below selector: `mb-4` (16px)

---

## 🧪 Testing Checklist

### Functionality:
- [ ] Click 15 min button - timer resets to 15:00
- [ ] Click 25 min button - timer resets to 25:00
- [ ] Click 45 min button - timer resets to 45:00
- [ ] Start timer - duration buttons become disabled
- [ ] Pause timer - duration buttons stay disabled
- [ ] Reset timer - duration buttons become enabled
- [ ] Complete 15 min session - confetti fires, resets to 15:00
- [ ] Complete 25 min session - confetti fires, resets to 25:00
- [ ] Complete 45 min session - confetti fires, resets to 45:00
- [ ] Session counter increments for all durations

### UI/UX:
- [ ] Selected duration is visually clear
- [ ] Disabled state is obvious
- [ ] Buttons fit on mobile (no wrapping)
- [ ] Hover effects work on enabled buttons
- [ ] No hover effects on disabled buttons
- [ ] Layout doesn't break on small screens

### Edge Cases:
- [ ] Change duration while paused - should work
- [ ] Change duration while running - should be disabled
- [ ] Rapid clicking duration buttons - no errors
- [ ] Complete timer then change duration - works correctly

---

## 🚨 Risks & Mitigation

### Risk 1: UI Clutter
**Risk:** Adding duration selector might make UI feel crowded  
**Mitigation:** Use compact buttons, clean spacing, test on mobile

### Risk 2: State Synchronization
**Risk:** Timer state might get out of sync with selected duration  
**Mitigation:** Use `defaultDuration` as single source of truth

### Risk 3: Breaking Existing Functionality
**Risk:** Changes might break timer, confetti, or session counter  
**Mitigation:** Test thoroughly after each step, keep changes minimal

### Risk 4: Mobile Layout Issues
**Risk:** Three buttons might not fit on small screens  
**Mitigation:** Use small button size, test on 375px width

---

## 📦 Dependencies

**Required:** None (uses existing components)

**Optional:** 
- Could use shadcn Select component for dropdown (Option B)
- Could use shadcn Input component for custom input (Option C)

---

## ⏱️ Time Breakdown

| Step | Task | Time |
|------|------|------|
| 1 | Add duration state | 5 min |
| 2 | Create duration selector UI | 15 min |
| 3 | Handle duration changes | 10 min |
| 4 | Update UI layout | 10 min |
| 5 | Add visual feedback | 5 min |
| 6 | Testing | 10 min |
| **Total** | | **55 min** |

---

## 🎯 Success Criteria

### Must Have:
- ✅ Three preset durations (15, 25, 45 min)
- ✅ Visual indication of selected duration
- ✅ Duration change disabled when timer running
- ✅ Timer resets to selected duration
- ✅ Confetti works for all durations
- ✅ No breaking changes

### Nice to Have:
- ✅ Smooth transitions between durations
- ✅ Tooltip showing duration description
- ✅ Keyboard shortcuts (1, 2, 3 for durations)

### Skip for MVP:
- ❌ Custom input field
- ❌ Save preference to localStorage
- ❌ More than 3 preset durations
- ❌ Break timer (separate feature)

---

## 🔄 Alternative Implementations

### If Time is Limited (30 min version):
**Simplified Approach:**
- Only 2 durations: 25 min (default), 45 min (deep work)
- Simple toggle button instead of 3 buttons
- Skip visual polish, focus on functionality

### If More Time Available (1.5 hour version):
**Enhanced Approach:**
- Add custom input field (Option C)
- Add localStorage to remember preference
- Add break timer (5 min, 10 min, 15 min)
- Add keyboard shortcuts
- Add duration descriptions/tooltips

---

## 📝 Code Changes Summary

### Files to Modify:
1. ✅ `resources/js/Components/wellness/PomodoroSection.tsx`
   - Add duration state
   - Add duration selector UI
   - Update handlers
   - Update timer logic

### New Components:
- None (all inline in PomodoroSection)

### New Dependencies:
- None

---

## 🎬 Demo Impact

### Before Custom Timer:
- Fixed 25-minute timer
- No flexibility
- One-size-fits-all approach

### After Custom Timer:
- ✨ Three duration options
- ✨ User can choose focus length
- ✨ More flexible and practical
- ✨ Shows attention to user needs

**Demo Talking Point:**
"Employees can choose their focus duration - 15 minutes for quick tasks, 25 for classic pomodoro, or 45 for deep work sessions."

---

## 💡 Questions to Answer

### Question 1: Which durations to include?
**Options:**
- A) 15, 25, 45 minutes ← **Recommended**
- B) 20, 25, 30 minutes (smaller increments)
- C) 15, 25, 50 minutes (classic pomodoro + break)

**Recommendation:** Option A (15, 25, 45) - Good variety, clear use cases

### Question 2: Where to place duration selector?
**Options:**
- A) Above timer display ← **Recommended**
- B) Below timer display
- C) Below controls

**Recommendation:** Option A - Most visible, logical flow

### Question 3: Button style?
**Options:**
- A) Outline buttons with solid active state ← **Recommended**
- B) Solid buttons with different opacity
- C) Tab-style buttons

**Recommendation:** Option A - Consistent with existing design

---

## ✅ Ready to Implement?

**Prerequisites:**
- ✅ Current timer working
- ✅ No existing bugs
- ✅ Time available (~1 hour)

**Next Steps:**
1. Answer the 3 questions above (or use recommendations)
2. Implement duration state
3. Add duration selector UI
4. Update handlers and logic
5. Test thoroughly
6. Update demo script

**Estimated Completion:** 55 minutes from start

---

## 🎯 Final Recommendation

**Should you implement this?**

**YES, if:**
- ✅ You have 1+ hour available
- ✅ You want to add more value to demo
- ✅ You want to show user-centric design
- ✅ You're comfortable with current features

**NO, if:**
- ❌ You're running low on time
- ❌ You haven't tested existing features yet
- ❌ You need to practice demo
- ❌ You want to keep it simple

**My Recommendation:** 
**YES** - You have 5.75 hours remaining, this adds good value, and it's a reasonable enhancement that shows you care about user needs. It's also a good talking point for judges.

---

**Last Updated:** April 17, 2026
