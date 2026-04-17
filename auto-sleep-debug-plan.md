# 🐛 AUTO-SLEEP DEBUG PLAN - SYSTEMATIC DEBUGGING

## Phase 1: Root Cause Investigation

### Problem Statement
- 30-second timer completes but no final warning appears
- No automatic sleep happens after 2 audio cycles
- User reports: "still the 30 sec hit and no automatic sleep happen or final warning"

### Evidence Gathering Strategy

**Add logging at EVERY critical point in the data flow:**

1. **Audio Cycle Tracking**
   - Log when Part 1 ends
   - Log when Part 2 ends
   - Log the cycle count BEFORE and AFTER increment
   - Log when cycle count reaches 2

2. **Sleep Enforcement Trigger**
   - Log when `startSleepCountdown()` is called
   - Log the state values at call time
   - Log when `setSleepEnforcementActive(true)` is called

3. **30-Second Timer**
   - Log when setTimeout starts (with timestamp)
   - Log when setTimeout fires (with timestamp)
   - Log the values of `isOpen` and `sleepEnforcementActive` when timeout fires
   - Log whether the condition passes or fails

4. **Final Warning**
   - Log when `setShowFinalWarning(true)` is called
   - Log when countdown starts
   - Log each countdown tick

5. **State Changes**
   - Log every state change with timestamp
   - Log the old and new values

### Hypothesis

**Primary Hypothesis:** Stale closure in `startSleepCountdown`

```typescript
const startSleepCountdown = useCallback(() => {
    setSleepEnforcementActive(true); // Sets to true
    
    setTimeout(() => {
        // ❌ This closure captures the OLD value of sleepEnforcementActive
        // When created, sleepEnforcementActive is FALSE
        // Even though we set it to TRUE above, the closure still sees FALSE
        if (isOpen && sleepEnforcementActive) { // Always FALSE!
            // This never executes!
```

**Why this happens:**
- `useCallback` dependencies include `sleepEnforcementActive`
- When callback is created, `sleepEnforcementActive` is `false`
- The closure captures this `false` value
- `setSleepEnforcementActive(true)` updates state but doesn't update the closure
- 30 seconds later, the closure checks the captured `false` value
- Condition fails, final warning never shows

**Expected Log Output if Hypothesis is Correct:**
```
[SLEEP ENFORCER] startSleepCountdown called
[SLEEP ENFORCER] Setting sleepEnforcementActive to TRUE
[SLEEP ENFORCER] Starting 30-second timer...
[SLEEP ENFORCER] State at timer start: isOpen=true, sleepEnforcementActive=false (captured)
... 30 seconds pass ...
[SLEEP ENFORCER] 30-second timer fired!
[SLEEP ENFORCER] Checking condition: isOpen=true, sleepEnforcementActive=false (STALE!)
[SLEEP ENFORCER] Condition FAILED - final warning NOT shown
```

### Secondary Hypothesis

**Effect re-runs causing listener detachment:**
- `audioCycleCount` is in the effect dependency array
- When it changes, effect re-runs
- Event listeners are removed and re-attached
- New listeners might have stale closure values

### Logging Implementation

Add these logs to `BreaktimePopup.tsx`:

```typescript
// In handlePart2Ended
console.log(`[AUDIO CYCLE] Part 2 ended`);
console.log(`[AUDIO CYCLE] Current cycle count: ${audioCycleCount}`);
const newCycleCount = audioCycleCount + 1;
console.log(`[AUDIO CYCLE] New cycle count: ${newCycleCount}`);

if (newCycleCount >= 2 && !sleepEnforcementActive) {
    console.log(`[AUDIO CYCLE] ✅ 2 cycles complete! Triggering sleep enforcement...`);
    console.log(`[AUDIO CYCLE] State before trigger: sleepEnforcementActive=${sleepEnforcementActive}`);
    startSleepCountdown();
}

// In startSleepCountdown
console.log(`[SLEEP ENFORCER] 🚨 startSleepCountdown CALLED`);
console.log(`[SLEEP ENFORCER] State at call: isOpen=${isOpen}, sleepEnforcementActive=${sleepEnforcementActive}`);
setSleepEnforcementActive(true);
console.log(`[SLEEP ENFORCER] Called setSleepEnforcementActive(true)`);

const timeoutStart = Date.now();
console.log(`[SLEEP ENFORCER] Starting 30-second timer at ${new Date(timeoutStart).toISOString()}`);
console.log(`[SLEEP ENFORCER] Captured values in closure: isOpen=${isOpen}, sleepEnforcementActive=${sleepEnforcementActive}`);

setTimeout(() => {
    const timeoutEnd = Date.now();
    const elapsed = (timeoutEnd - timeoutStart) / 1000;
    console.log(`[SLEEP ENFORCER] ⏰ 30-second timer FIRED after ${elapsed}s`);
    console.log(`[SLEEP ENFORCER] Current state: isOpen=${isOpen}, sleepEnforcementActive=${sleepEnforcementActive}`);
    console.log(`[SLEEP ENFORCER] Checking condition: isOpen && sleepEnforcementActive = ${isOpen && sleepEnforcementActive}`);
    
    if (isOpen && sleepEnforcementActive) {
        console.log(`[SLEEP ENFORCER] ✅ Condition PASSED - showing final warning`);
        setShowFinalWarning(true);
        setSleepCountdown(10);
        // ... rest of code
    } else {
        console.log(`[SLEEP ENFORCER] ❌ Condition FAILED - final warning NOT shown`);
        console.log(`[SLEEP ENFORCER] Reason: isOpen=${isOpen}, sleepEnforcementActive=${sleepEnforcementActive}`);
    }
}, 30000);
```

### Test Procedure

1. Click "5PM" test button
2. Wait for 2 audio cycles to complete
3. Observe console logs
4. Wait 30 seconds
5. Check if final warning appears
6. Analyze logs to confirm hypothesis

### Expected Results

**If Primary Hypothesis is Correct:**
- Logs will show `sleepEnforcementActive=false` in the timeout closure
- Condition will fail
- Final warning won't appear

**If Secondary Hypothesis is Correct:**
- Logs will show effect re-running multiple times
- Event listeners being removed/re-attached
- Cycle count might reset or not increment properly

## Phase 2: Pattern Analysis (After Logging)

Once we confirm the root cause, we'll look at:
- How React closures work with useCallback
- How to properly handle state in async callbacks
- Working examples of timer patterns in React

## Phase 3: Hypothesis Testing

**Fix for Primary Hypothesis:**
Use refs instead of state for the condition check:

```typescript
const sleepEnforcementActiveRef = useRef(false);

const startSleepCountdown = useCallback(() => {
    sleepEnforcementActiveRef.current = true;
    setSleepEnforcementActive(true);
    
    setTimeout(() => {
        if (isOpen && sleepEnforcementActiveRef.current) {
            // Now checks the ref, which is always current
```

**Fix for Secondary Hypothesis:**
Remove `audioCycleCount` from effect dependencies, use functional setState:

```typescript
const handlePart2Ended = () => {
    setAudioCycleCount(prev => {
        const newCount = prev + 1;
        if (newCount >= 2 && !sleepEnforcementActive) {
            startSleepCountdown();
        }
        return newCount;
    });
};
```

## Phase 4: Implementation (After Confirmation)

1. Add comprehensive logging (this step)
2. Run test and gather evidence
3. Confirm hypothesis
4. Implement minimal fix
5. Test again
6. Remove debug logs if fix works

---

**STATUS**: Ready to add logging for evidence gathering
**NEXT STEP**: Add logs to BreaktimePopup.tsx
