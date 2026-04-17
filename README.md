# 🔋 Beat Energy Gap

> **A wellness-focused productivity app that helps developers and office workers maintain energy, focus, and work-life balance throughout the day.**

<p align="center">
  <img src="public/images/beat-energy-gap-logo.png" alt="Beat Energy Gap Logo" width="200" />
</p>

<p align="center">
  <strong>Powered by Socia × Beat Energy Gap Partnership</strong>
</p>

---

## 📖 About Beat Energy Gap

Beat Energy Gap is a comprehensive wellness dashboard designed to combat the "energy gap" that developers and office workers experience during long work sessions. The app combines productivity techniques with wellness reminders to help you maintain peak performance while taking care of your health.

Built with **Laravel 11**, **React**, **TypeScript**, and **Inertia.js**, featuring a bold **Neo-Brutalist design** that makes wellness fun and engaging.

---

## ✨ Key Features

### 🎯 **1. Dashboard Overview**
- **Real-time Manila Clock** - Always know the current time in Asia/Manila timezone
- **Daily Statistics** - Track your sessions, focus time, and breaks taken
- **Quick Access Cards** - Navigate to all wellness features from one place
- **Pro Tips** - Get helpful suggestions to optimize your workflow

### ⏱️ **2. Pomodoro Timer**
- **Multiple Duration Options**: 25 min (classic), 15 min (short), 45 min (deep work), 5 sec (testing)
- **Visual Timer Display** - Large, easy-to-read countdown with progress indicator
- **Celebration Confetti** - 4-direction confetti burst when timer completes
- **Start/Pause/Reset Controls** - Full control over your focus sessions
- **Neo-Brutalist Design** - Bold colors and thick borders for visual clarity

### ☕ **3. Break Reminder System**
- **Customizable Break Time** - Set your preferred break time (default: 5:00 PM)
- **24-Hour Time Input** - Easy time selection with 12-hour preview
- **Enable/Disable Toggle** - Turn reminders on/off as needed
- **Automatic Notifications** - Get reminded when it's time to take a break
- **Persistent Settings** - Your preferences are saved in localStorage

#### 🚨 **Aggressive Break Enforcement** (5 PM Popup)
When 5 PM hits (or your custom break time), the app activates an aggressive wellness enforcement system:

1. **Full-Screen Popup** - Impossible to miss, with confetti celebration
2. **Sequential Audio Alerts** - Two-part audio message plays automatically
3. **30-Second Grace Period** - Time to save your work and prepare
4. **Final Warning** - Red skull screen with 10-second countdown
5. **Auto-Sleep Mode** - PC automatically suspends if ignored (demo mode available)
6. **Multiple Escape Routes** - Dismiss buttons, ESC key, or "Take a Break Now" button

**Purpose**: Prevents developers from overworking and ensures mandatory break time.

### 🎰 **4. Lunch Slot Machine**
An interactive, gamified meal suggestion system with three independent slot reels:

#### **Rice Slot** (Green)
- Rice (₱20)
- Camel Cigarettes (₱150) - Fun demo item
- No Rice (₱0)

#### **Viand Slot** (Orange)
- Kikiam (₱30-50) - Filipino street food
- Pares (₱60-80) - Braised beef
- Rice & Chicken (₱70-100) - Classic combo
- Siomai (₱25-40) - Steamed dumplings
- No Viand (₱0)

#### **Drink Slot** (Blue)
- Iced Coffee (₱40)
- Sting Energy Drink (₱25)
- Water (₱15)
- No Drink (₱0)

**Features**:
- **Independent Spinning** - Spin each slot individually
- **Visual Animations** - 2-second spinning animation per slot
- **Image Display** - Actual food images (128px selected, 96px spinning, 64px summary)
- **Price Calculation** - Automatic total price calculation
- **Confetti Celebration** - Fires when all three slots complete
- **Meal Summary** - Shows your complete meal with images and total cost

### 🎨 **5. Neo-Brutalist Design System**
- **Bold Colors**: Yellow, Green, Blue, Orange, Purple
- **Thick Borders**: 3px, 4px, 5px, 8px black borders
- **Brutal Shadows**: Multi-layered shadow effects
- **Hover Effects**: Translate animations on hover
- **High Contrast**: Black text on vibrant backgrounds
- **Responsive Layout**: Mobile-first design with Tailwind CSS

### 🔐 **6. Authentication System**
- **User Registration** - Create your account
- **Login/Logout** - Secure authentication with Laravel Breeze
- **Profile Management** - Update your information
- **Session Management** - Secure session handling

### 📱 **7. Responsive Design**
- **Mobile Sidebar** - Hamburger menu with slide-out navigation
- **Desktop Sidebar** - Permanent sidebar with quick stats
- **Adaptive Layouts** - Optimized for all screen sizes
- **Touch-Friendly** - Large buttons and interactive elements

---

## 🛠️ Tech Stack

### **Backend**
- **Laravel 11** - PHP framework
- **Inertia.js** - Modern monolith architecture
- **MySQL** - Database
- **Laravel Breeze** - Authentication scaffolding

### **Frontend**
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool
- **Lucide React** - Icon library
- **Canvas Confetti** - Celebration effects

### **Design**
- **Neo-Brutalism** - Bold, high-contrast design style
- **Custom Tailwind Config** - Brutal colors and shadows
- **Responsive Grid** - Mobile-first layouts

---

## 📦 Installation

### **Prerequisites**
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8.0+

### **Setup Steps**

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/beat-energy-gap.git
cd beat-energy-gap
```

2. **Install PHP dependencies**
```bash
composer install
```

3. **Install Node dependencies**
```bash
npm install
```

4. **Environment setup**
```bash
cp .env.example .env
php artisan key:generate
```

5. **Configure database**
Edit `.env` file:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=beat_energy_gap
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

6. **Run migrations**
```bash
php artisan migrate
```

7. **Build assets**
```bash
npm run build
```

8. **Start development servers**

Terminal 1 (Laravel):
```bash
php artisan serve
```

Terminal 2 (Vite):
```bash
npm run dev
```

9. **Access the app**
Open `http://localhost:8000` in your browser

---

## 🎮 Usage Guide

### **Getting Started**
1. Register a new account or login
2. Navigate to the Dashboard
3. Explore each wellness feature:
   - **Focus** - Set daily intentions
   - **Pomodoro** - Start a focus session
   - **Break** - Configure break reminders
   - **Lunch** - Spin the slot machine for meal ideas

### **Setting Up Break Reminders**
1. Go to **Break** page
2. Click **Break Time Settings**
3. Set your preferred break time (24-hour format)
4. Toggle **Enable Break Reminder**
5. Click **Save Settings**

### **Using the Pomodoro Timer**
1. Go to **Pomodoro** page
2. Select duration (25 min recommended)
3. Click **Start** button
4. Focus on your work
5. Enjoy the confetti when timer completes!

### **Spinning the Lunch Slot Machine**
1. Go to **Lunch** page
2. Click **Spin** on each slot (Rice, Viand, Drink)
3. Watch the animations
4. See your meal combination and total price
5. Enjoy the confetti celebration!

---

## 🔧 Configuration

### **Break Time Settings**
Stored in browser localStorage:
```javascript
{
  time: "17:00",        // 24-hour format
  enabled: true,        // Enable/disable reminders
  lastShown: "2026-04-17" // Prevents duplicate notifications
}
```

### **Sleep Enforcement**
- **Demo Mode** (default): Shows success message without sleeping PC
- **Production Mode**: Requires system permissions to suspend PC

To enable production mode:
1. Uncomment production code in `BreaktimePopup.tsx`
2. Comment out demo mode block
3. Set up sudo permissions (Linux) or run with elevated privileges

---

## 🎨 Design Philosophy

### **Neo-Brutalism Principles**
1. **Bold & Unapologetic** - Thick borders, high contrast
2. **Functional First** - Clarity over decoration
3. **Playful Energy** - Vibrant colors, fun interactions
4. **Honest Materials** - No gradients, no shadows (except brutal ones)
5. **Accessibility** - High contrast for readability

### **Color Palette**
- **Yellow** (`#FFFF00`) - Dashboard, primary actions
- **Green** (`#00FF00`) - Focus, success states
- **Blue** (`#0000FF`) - Pomodoro, information
- **Orange** (`#FF6B00`) - Break, warnings
- **Purple** (`#9D00FF`) - Lunch, special features
- **Cream** (`#FFFEF0`) - Background
- **Black** (`#000000`) - Borders, text

---

## 📁 Project Structure

```
beat-energy-gap/
├── app/
│   ├── Http/Controllers/
│   │   ├── SystemController.php      # Sleep command API
│   │   └── ProfileController.php     # User profile
│   └── Models/
│       └── User.php
├── resources/
│   ├── js/
│   │   ├── Components/
│   │   │   ├── dashboard/
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── ManilaClock.tsx
│   │   │   │   ├── BreaktimePopup.tsx
│   │   │   │   ├── BreakReminderPopup.tsx
│   │   │   │   ├── MealSuggestionPopup.tsx
│   │   │   │   └── BreakTimeSettings.tsx
│   │   │   ├── lunch/
│   │   │   │   ├── SlotMachine.tsx
│   │   │   │   ├── SlotReel.tsx
│   │   │   │   └── MealSummary.tsx
│   │   │   └── wellness/
│   │   │       ├── PomodoroSection.tsx
│   │   │       └── BreakSection.tsx
│   │   ├── Pages/
│   │   │   └── Dashboard/
│   │   │       ├── Overview.tsx
│   │   │       ├── Focus.tsx
│   │   │       ├── Pomodoro.tsx
│   │   │       ├── Break.tsx
│   │   │       └── Lunch.tsx
│   │   ├── Layouts/
│   │   │   └── DashboardLayout.tsx
│   │   ├── hooks/
│   │   │   ├── useBreaktimeChecker.ts
│   │   │   ├── useBreakReminderChecker.ts
│   │   │   └── useSlotMachine.ts
│   │   └── lib/
│   │       └── lunch-data.ts
│   └── css/
│       └── app.css
├── public/
│   ├── images/
│   │   ├── rice/
│   │   ├── viand/
│   │   ├── drinks/
│   │   ├── socia.jpg
│   │   └── stretching.png
│   └── sounds/
│       ├── breaktime-part1.mp3
│       └── breaktime-part2.mp3
├── routes/
│   └── web.php
├── tailwind.config.js
└── package.json
```

---

## 🧪 Testing

### **Manual Testing Checklist**

#### Pomodoro Timer
- [ ] Start timer with different durations
- [ ] Pause and resume timer
- [ ] Reset timer
- [ ] Verify confetti on completion
- [ ] Test 5-second timer for quick testing

#### Break Reminder
- [ ] Set custom break time
- [ ] Enable/disable toggle works
- [ ] Settings persist after refresh
- [ ] Popup appears at set time
- [ ] Audio plays correctly
- [ ] Dismiss buttons work
- [ ] ESC key cancels popup

#### Lunch Slot Machine
- [ ] Spin each slot independently
- [ ] Animations play smoothly
- [ ] Images display correctly
- [ ] Price calculation is accurate
- [ ] Confetti fires when all slots complete
- [ ] Meal summary shows correctly

#### Sleep Enforcement
- [ ] 2 audio cycles complete
- [ ] 30-second grace period starts
- [ ] Final warning appears
- [ ] 10-second countdown works
- [ ] Dismiss cancels sleep
- [ ] Demo mode shows success message

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

---

## 🙏 Acknowledgments

- **Socia** - Partnership and support
- **Laravel** - Excellent PHP framework
- **React** - Powerful UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Neo-Brutalism** - Design inspiration

---

## 📞 Support

For support, email [support@beatenergygap.com](mailto:support@beatenergygap.com) or open an issue on GitHub.

---

## 🚀 Roadmap

### **Planned Features**
- [ ] Focus session history and analytics
- [ ] Break streak tracking
- [ ] Custom meal options in slot machine
- [ ] Team wellness challenges
- [ ] Mobile app (React Native)
- [ ] Desktop notifications
- [ ] Integration with calendar apps
- [ ] Wellness reports and insights

---

<p align="center">
  <strong>Built with ❤️ for developers who care about their health</strong>
</p>

<p align="center">
  <strong>Beat Energy Gap × Socia Partnership</strong>
</p>
