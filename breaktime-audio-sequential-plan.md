# 🔊 BREAKTIME POPUP - SEQUENTIAL AUDIO PLAYBACK PLAN

## 📋 OVERVIEW

Replace single looping audio with **sequential two-part audio system** that plays `breaktime-part1.mp3` followed by `breaktime-part2.mp3` in a continuous loop until the popup is dismissed.

## 🎯 REQUIREMENTS

### Audio Behavior
1. **Part 1 plays first**: `breaktime-part1.mp3` plays when popup opens
2. **Part 2 plays after Part 1**: `breaktime-part2.mp3` plays when Part 1 ends
3. **Loop back to Part 1**: When Part 2 ends, play Part 1 again
4. **Continue looping**: Keep alternating Part 1 → Part 2 → Part 1 → Part 2...
5. **Stop on dismiss**: Stop audio when user clicks "DISMISS" or "TAKE A BREAK NOW" button

### Audio Files
```
public/sounds/
├── breaktime-part1.mp3   # First audio (NEW)
├── breaktime-part2.mp3   # Second audio (NEW)
└── breaktime.mp3         # Old single file (can be removed)
```

## 🔧 CURRENT IMPLEMENTATION

### Current Code (BreaktimePopup.tsx)
```typescript
const audioRef = useRef<HTMLAudioElement | null>(null);

useEffect(() => {
    if (isOpen) {
        // Play looping sound
        if (audioRef.current) {
            audioRef.current.loop = true;  // ← Simple loop
            audioRef.current.play().catch(err => {
                console.log('Audio autoplay prevented:', err);
            });
        }
    } else {
        // Stop sound when closed
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }
}, [isOpen]);

// JSX
<audio ref={audioRef} src="/sounds/breaktime.mp3" />
```

**Problem**: Single audio file with `loop = true` doesn't allow sequential playback.

## 🎨 NEW IMPLEMENTATION DESIGN

### Approach: Two Audio Elements + Event Listeners

**Strategy**: Use two separate `<audio>` elements and listen for `ended` event to trigger the next audio.

### State Management
```typescript
const [currentAudio, setCurrentAudio] = useState<'part1' | 'part2'>('part1');
const audio1Ref = useRef<HTMLAudioElement | null>(null); // Part 1
const audio2Ref = useRef<HTMLAudioElement | null>(null); // Part 2
```

### Audio Flow Logic
```
Popup Opens
    ↓
Play Part 1
    ↓
Part 1 Ends (onEnded event)
    ↓
Play Part 2
    ↓
Part 2 Ends (onEnded event)
    ↓
Play Part 1 (loop back)
    ↓
... continues until popup closes
```

## 📝 DETAILED IMPLEMENTATION PLAN

### Step 1: Update State and Refs

**Add new state and refs:**
```typescript
const audio1Ref = useRef<HTMLAudioElement | null>(null); // breaktime-part1.mp3
const audio2Ref = useRef<HTMLAudioElement | null>(null); // breaktime-part2.mp3
const [currentAudio, setCurrentAudio] = useState<'part1' | 'part2'>('part1');
```

**Remove old ref:**
```typescript
// DELETE: const audioRef = useRef<HTMLAudioElement | null>(null);
```

### Step 2: Create Audio Control Functions

**Play Part 1:**
```typescript
const playPart1 = useCallback(() => {
    if (audio1Ref.current) {
        audio1Ref.current.currentTime = 0; // Reset to start
        audio1Ref.current.play().catch(err => {
            console.log('Audio Part 1 autoplay prevented:', err);
        });
        setCurrentAudio('part1');
    }
}, []);
```

**Play Part 2:**
```typescript
const playPart2 = useCallback(() => {
    if (audio2Ref.current) {
        audio2Ref.current.currentTime = 0; // Reset to start
        audio2Ref.current.play().catch(err => {
            console.log('Audio Part 2 autoplay prevented:', err);
        });
        setCurrentAudio('part2');
    }
}, []);
```

**Stop All Audio:**
```typescript
const stopAllAudio = useCallback(() => {
    if (audio1Ref.current) {
        audio1Ref.current.pause();
        audio1Ref.current.currentTime = 0;
    }
    if (audio2Ref.current) {
        audio2Ref.current.pause();
        audio2Ref.current.currentTime = 0;
    }
}, []);
```

### Step 3: Setup Event Listeners

**Add event listeners when popup opens:**
```typescript
useEffect(() => {
    if (isOpen) {
        // Start confetti
        triggerConfetti();
        
        // Setup audio event listeners
        const handlePart1Ended = () => {
            console.log('[Breaktime Audio] Part 1 ended, playing Part 2');
            playPart2();
        };
        
        const handlePart2Ended = () => {
            console.log('[Breaktime Audio] Part 2 ended, looping back to Part 1');
            playPart1();
        };
        
        // Attach event listeners
        if (audio1Ref.current) {
            audio1Ref.current.addEventListener('ended', handlePart1Ended);
        }
        if (audio2Ref.current) {
            audio2Ref.current.addEventListener('ended', handlePart2Ended);
        }
        
        // Start playing Part 1
        playPart1();
        
        // Cleanup function
        return () => {
            if (audio1Ref.current) {
                audio1Ref.current.removeEventListener('ended', handlePart1Ended);
            }
            if (audio2Ref.current) {
                audio2Ref.current.removeEventListener('ended', handlePart2Ended);
            }
            stopAllAudio();
        };
    } else {
        // Popup closed - stop all audio
        stopAllAudio();
        setIsAnimating(false);
    }
}, [isOpen, playPart1, playPart2, stopAllAudio]);
```

### Step 4: Update JSX Audio Elements

**Replace single audio element with two:**
```typescript
// BEFORE
<audio ref={audioRef} src="/sounds/breaktime.mp3" />

// AFTER
<audio ref={audio1Ref} src="/sounds/breaktime-part1.mp3" />
<audio ref={audio2Ref} src="/sounds/breaktime-part2.mp3" />
```

### Step 5: Ensure Cleanup on Button Clicks

**Both buttons should stop audio:**
```typescript
// "TAKE A BREAK NOW" button
<button
    onClick={() => {
        stopAllAudio(); // Stop audio first
        onClose();      // Then close popup
    }}
    className="..."
>
    TAKE A BREAK NOW
</button>

// "DISMISS" button
<button
    onClick={() => {
        stopAllAudio(); // Stop audio first
        onClose();      // Then close popup
    }}
    className="..."
>
    DISMISS
</button>
```

**Note**: The `onClose` handler in parent component already triggers meal suggestion popup, so we just need to ensure audio stops before closing.

## 🎯 COMPLETE CODE STRUCTURE

### Updated BreaktimePopup.tsx Structure

```typescript
export default function BreaktimePopup({ isOpen, onClose }: BreaktimePopupProps) {
    // Refs for two audio elements
    const audio1Ref = useRef<HTMLAudioElement | null>(null);
    const audio2Ref = useRef<HTMLAudioElement | null>(null);
    
    // State
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentAudio, setCurrentAudio] = useState<'part1' | 'part2'>('part1');
    
    // Audio control functions
    const playPart1 = useCallback(() => { /* ... */ }, []);
    const playPart2 = useCallback(() => { /* ... */ }, []);
    const stopAllAudio = useCallback(() => { /* ... */ }, []);
    
    // Main effect - handles popup open/close
    useEffect(() => {
        if (isOpen) {
            setIsAnimating(true);
            triggerConfetti();
            
            // Setup event listeners
            const handlePart1Ended = () => playPart2();
            const handlePart2Ended = () => playPart1();
            
            audio1Ref.current?.addEventListener('ended', handlePart1Ended);
            audio2Ref.current?.addEventListener('ended', handlePart2Ended);
            
            // Start playing
            playPart1();
            
            // Cleanup
            return () => {
                audio1Ref.current?.removeEventListener('ended', handlePart1Ended);
                audio2Ref.current?.removeEventListener('ended', handlePart2Ended);
                stopAllAudio();
            };
        } else {
            stopAllAudio();
            setIsAnimating(false);
        }
    }, [isOpen, playPart1, playPart2, stopAllAudio]);
    
    // Confetti function
    const triggerConfetti = () => { /* ... */ };
    
    if (!isOpen) return null;
    
    return (
        <>
            {/* Two Audio Elements */}
            <audio ref={audio1Ref} src="/sounds/breaktime-part1.mp3" />
            <audio ref={audio2Ref} src="/sounds/breaktime-part2.mp3" />
            
            {/* Popup UI */}
            <div className="...">
                {/* ... popup content ... */}
                
                <button onClick={() => { stopAllAudio(); onClose(); }}>
                    TAKE A BREAK NOW
                </button>
                <button onClick={() => { stopAllAudio(); onClose(); }}>
                    DISMISS
                </button>
            </div>
        </>
    );
}
```

## 🔍 KEY IMPLEMENTATION DETAILS

### Event Listener Pattern
```typescript
// When Part 1 ends → Play Part 2
audio1.addEventListener('ended', () => playPart2());

// When Part 2 ends → Play Part 1 (loop)
audio2.addEventListener('ended', () => playPart1());
```

### Cleanup Pattern
```typescript
// Always remove event listeners in cleanup
return () => {
    audio1Ref.current?.removeEventListener('ended', handlePart1Ended);
    audio2Ref.current?.removeEventListener('ended', handlePart2Ended);
    stopAllAudio();
};
```

### Button Click Pattern
```typescript
// Stop audio before closing
onClick={() => {
    stopAllAudio();
    onClose();
}}
```

## 🎵 AUDIO FILE REQUIREMENTS

### File Locations
```
public/sounds/
├── breaktime-part1.mp3   ← User will provide
├── breaktime-part2.mp3   ← User will provide
```

### File Specifications
- Format: MP3
- Location: `public/sounds/` directory
- Naming: Exact names as specified above
- No loop flag needed (handled by event listeners)

## 🧪 TESTING CHECKLIST

### Functionality Tests
- [ ] Part 1 plays when popup opens
- [ ] Part 2 plays after Part 1 ends
- [ ] Part 1 plays again after Part 2 ends (loop)
- [ ] Audio continues looping until dismissed
- [ ] "TAKE A BREAK NOW" button stops audio
- [ ] "DISMISS" button stops audio
- [ ] No audio plays after popup closes
- [ ] No memory leaks (event listeners cleaned up)

### Edge Cases
- [ ] Rapid open/close doesn't cause audio overlap
- [ ] Multiple popups don't play audio simultaneously
- [ ] Audio stops immediately on button click
- [ ] Browser autoplay restrictions handled gracefully
- [ ] Audio files missing doesn't crash app

### Browser Compatibility
- [ ] Chrome: Audio plays correctly
- [ ] Firefox: Audio plays correctly
- [ ] Safari: Audio plays correctly (may need user interaction)
- [ ] Edge: Audio plays correctly

## ⚠️ IMPORTANT NOTES

### Autoplay Restrictions
- Modern browsers block autoplay without user interaction
- First popup may not play audio automatically
- Subsequent popups (after user interaction) should work
- Console will log if autoplay is prevented

### Memory Management
- Always remove event listeners in cleanup
- Always stop audio when popup closes
- Use `useCallback` to prevent unnecessary re-renders
- Refs don't trigger re-renders (good for audio elements)

### Audio State
- `currentAudio` state is optional (for debugging)
- Can be used to show which part is playing (UI indicator)
- Not required for functionality

## 📊 IMPLEMENTATION STEPS

### Step 1: Backup Current Code (5 min)
- Copy current `BreaktimePopup.tsx` to backup file
- Ensure we can rollback if needed

### Step 2: Update Refs and State (10 min)
- Add `audio1Ref` and `audio2Ref`
- Add `currentAudio` state
- Remove old `audioRef`

### Step 3: Create Audio Functions (15 min)
- Implement `playPart1()`
- Implement `playPart2()`
- Implement `stopAllAudio()`
- Use `useCallback` for optimization

### Step 4: Update useEffect (20 min)
- Add event listeners for `ended` events
- Call `playPart1()` on popup open
- Add cleanup function
- Test event listener attachment

### Step 5: Update JSX (5 min)
- Replace single `<audio>` with two elements
- Update button onClick handlers
- Add audio file paths

### Step 6: Testing (15 min)
- Test Part 1 → Part 2 transition
- Test Part 2 → Part 1 loop
- Test button dismissals
- Test rapid open/close
- Check console for errors

**Total Time**: ~1.5 hours

## 🎯 EXPECTED BEHAVIOR

### User Experience Flow
```
1. 5 PM hits
2. Popup appears with confetti
3. Part 1 audio starts playing
4. Part 1 finishes
5. Part 2 audio starts playing
6. Part 2 finishes
7. Part 1 audio starts playing again (loop)
8. ... continues until user clicks button
9. User clicks "DISMISS" or "TAKE A BREAK NOW"
10. Audio stops immediately
11. Popup closes
12. Meal suggestion popup appears (existing behavior)
```

### Console Logs (for debugging)
```
[Breaktime Audio] Part 1 started
[Breaktime Audio] Part 1 ended, playing Part 2
[Breaktime Audio] Part 2 started
[Breaktime Audio] Part 2 ended, looping back to Part 1
[Breaktime Audio] Part 1 started
... (continues)
[Breaktime Audio] Stopped all audio
```

## 🚀 READY TO IMPLEMENT

This plan provides:
- ✅ Complete implementation strategy
- ✅ Detailed code examples
- ✅ Event listener pattern
- ✅ Cleanup and memory management
- ✅ Testing checklist
- ✅ Step-by-step implementation guide

**Next Step**: User provides `breaktime-part1.mp3` and `breaktime-part2.mp3` files, then we implement the code changes.

---

**Status**: PLAN COMPLETE - READY FOR IMPLEMENTATION
**Files to Modify**: `resources/js/Components/dashboard/BreaktimePopup.tsx`
**Audio Files Needed**: `public/sounds/breaktime-part1.mp3`, `public/sounds/breaktime-part2.mp3`
