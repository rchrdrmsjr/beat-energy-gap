You are helping me win a 12-hour solo hackathon.
**Idea:** Internal Employee Wellness & Productivity Assistant — an internal company system that helps employees manage break reminders, pomodoro focus sessions, lunch suggestions, daily focus reminders, and simple work routine guidance.

**Stack:** Laravel + Inertia React + SQLite

**Return:**

**1. Smallest MVP**
A simple internal dashboard where an employee can:

* see today’s focus reminder
* start a pomodoro session
* get one random lunch suggestion
* view a fixed break reminder for the day

That’s enough. No auth complexity, no team management, no analytics first.

**2. Features to cut**
Cut these for the 12-hour version:

* multi-user role system
* advanced meal planner
* notification history
* analytics/reports
* custom recurring schedules
* sound alerts
* calendar sync
* team-wide dashboards
* admin settings panel

Keep only the most demoable and visible features.

**3. Best demo flow**

1. Open the internal dashboard
2. Show the daily focus reminder card
3. Start a pomodoro timer
4. Show the break reminder section
5. Click “Suggest Lunch” and show a random meal recommendation
6. End by explaining that this helps internal teams maintain focus, wellness, and daily routine in one simple company tool

That is a clean and fast demo flow.

**4. Main risks**

* Scope becoming too big because the idea can expand easily
* Spending too much time polishing UI instead of finishing working features
* Timer logic becoming more complex than expected
* Trying to add too many “nice-to-have” wellness features
* Losing time on notifications or real-time behavior that is not needed for MVP

**5. Build order**

1. Set up Laravel + Inertia React + SQLite
2. Create one dashboard page
3. Add static cards for:

   * focus reminder
   * break reminder
   * lunch suggestion
4. Add random lunch suggestion logic
5. Add a basic pomodoro timer
6. Polish layout and UI hierarchy
7. Add small demo-ready touches like icons, better labels, and empty/loading states if needed
8. Practice the 2-minute demo

Best mindset:
**Build one polished internal dashboard, not five separate tools.**