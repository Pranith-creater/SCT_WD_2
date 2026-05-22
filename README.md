# ⏱️ Modern Stopwatch Web Application

A premium, futuristic stopwatch web application built with Node.js, Express.js, HTML, CSS, and Vanilla JavaScript. Features a dark-themed UI with neon cyan and blue glowing accents, glassmorphism effects, and smooth animations.

## ✨ Features

### Core Functionality
- **Large Digital Display** - Real-time, high-precision time tracking (minutes:seconds:milliseconds)
- **Start/Pause Control** - Smooth start and pause functionality
- **Reset Button** - Quickly reset the timer to 00:00:00
- **Lap Recording** - Record unlimited lap times with automatic storage
- **Lap Management** - View, copy, and delete individual lap times
- **Best Lap Tracking** - Automatic identification and highlighting of best lap time

### UI/UX Features
- **Futuristic Dark Theme** - Navy/purple background with neon cyan and blue accents
- **Glassmorphism Design** - Frosted glass effect with backdrop blur
- **Smooth Animations** - Elegant transitions and interactive feedback
- **Responsive Layout** - Fully optimized for desktop, tablet, and mobile devices
- **Light/Dark Mode Toggle** - Switch between dark and light themes
- **Animated Background** - Floating particles with dynamic animations
- **Status Indicator** - Real-time display of stopwatch state (RUNNING/PAUSED/STOPPED)

### Advanced Features
- **Keyboard Shortcuts**
  - `Space` - Start/Pause
  - `R` - Reset
  - `L` - Record Lap (when running)
- **Sound Effects** - Audio feedback for all interactions (generated with Web Audio API)
- **Local Storage** - Automatically saves lap history and theme preference
- **Copy to Clipboard** - Quick copy button for individual lap times
- **Statistics Footer** - Display total laps and best time
- **Social Links** - Placeholder links for developer credits

## 🚀 Tech Stack

- **Backend:** Node.js with Express.js
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling:** CSS Grid, Flexbox, CSS Variables, Animations
- **Storage:** Browser Local Storage API
- **Audio:** Web Audio API

## 📋 Project Structure

```
StopWatch/
├── server.js                 # Express server configuration
├── package.json              # Project dependencies
├── public/
│   ├── index.html           # Main HTML file
│   ├── css/
│   │   └── styles.css       # All styling and animations
│   └── js/
│       ├── app.js           # Main stopwatch logic
│       └── particles.js     # Background particle system
└── README.md                # Documentation
```

## 💻 Installation & Setup

### Prerequisites
- Node.js (v12.0.0 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to the project directory**
   ```bash
   cd StopWatch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   node server.js
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - The application will load with the futuristic UI

## 🎮 Usage

### Basic Operations

1. **Start Timer**
   - Click the "Start" button or press `Space`
   - The status indicator changes to "RUNNING"
   - The display updates in real-time

2. **Pause Timer**
   - Click the "Pause" button or press `Space`
   - Timer pauses at current time
   - Status indicator changes to "PAUSED"

3. **Record Lap**
   - While timer is running, click "Lap" or press `L`
   - Current time is recorded and displayed in the laps section
   - Timer continues running

4. **Reset Timer**
   - Click the "Reset" button or press `R`
   - Timer resets to 00:00:00
   - Status returns to "STOPPED"
   - Current session lap is cleared (laps saved in history remain)

5. **Manage Laps**
   - **Copy Lap Time** - Click the 📋 icon to copy lap time to clipboard
   - **Delete Lap** - Click the 🗑️ icon to remove individual lap
   - **Clear All** - Click the ✕ button to clear all saved laps
   - **Best Lap** - Automatically highlighted with 🏆 badge

### Theme Switching

- Click the 🌙/☀️ icon in the top-right to toggle between dark and light themes
- Your preference is automatically saved to local storage

## 🎨 Design Highlights

### Visual Features
- **Neon Gradient Text** - App title uses cyan-to-blue gradient
- **Glassmorphism Cards** - Semi-transparent backgrounds with blur effect
- **Glow Effects** - Neon cyan and blue shadows for depth
- **Smooth Transitions** - 0.3s ease transitions on all interactions
- **Pulse Animation** - Background glow pulses subtly
- **Staggered Animations** - Elements animate in sequence on load

### Color Palette
- **Primary Background:** #0a0e27 (dark navy)
- **Secondary Background:** #1a1f3a (slightly lighter navy)
- **Neon Cyan:** #00f7ff
- **Neon Blue:** #0080ff
- **Neon Purple:** #bf00ff
- **Neon Teal:** #00d9d9

### Typography
- **Primary Font:** Inter (modern, clean sans-serif)
- **Mono Font:** JetBrains Mono (for time display)

## 📱 Responsive Design

The application is fully responsive with optimized layouts for:

- **Desktop** (1200px+) - Full featured layout
- **Tablet** (768px - 1199px) - Adjusted spacing and button sizes
- **Mobile** (480px - 767px) - Stacked layout, larger touch targets
- **Small Mobile** (<480px) - Compact view with readable text

## 🔧 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --neon-cyan: #00f7ff;
  --neon-blue: #0080ff;
  /* ... more variables ... */
}
```

### Particle Count
In `particles.js`, modify:
```javascript
this.particleCount = 30; // Adjust particle quantity
```

### Sound Effects
Toggle sound effects by commenting out `playSound()` calls in `app.js`

### Local Storage Keys
- `stopwatch-laps` - Stores all recorded lap times
- `stopwatch-theme` - Stores user's theme preference

## 🌐 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Opera (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Start/Pause |
| `R` | Reset |
| `L` | Record Lap (when running) |

## 🎵 Sound Feedback

All buttons produce Web Audio API-generated beeps:
- **Start:** 900 Hz tone
- **Pause:** 700 Hz tone
- **Reset:** 500 Hz tone (longer)
- **Lap:** 1000 Hz tone
- **Clear:** 400 Hz tone (longest)

## 📊 Statistics

The footer displays:
- **Total Laps:** Number of recorded laps
- **Best Time:** Fastest lap time recorded
- **Developer Credits:** Placeholder for your information

## 🚨 Performance Considerations

- Optimized animation performance using CSS animations
- Minimal JavaScript reflows
- Efficient DOM updates
- LocalStorage for persistent data
- Debounced window resize handlers

## 🔮 Optional Enhancements

Future features you can add:
- [ ] Split times between laps
- [ ] Export lap data as CSV/JSON
- [ ] Stopwatch history with charts
- [ ] Multiple stopwatch presets
- [ ] Voice commands
- [ ] Haptic feedback on mobile
- [ ] Custom themes
- [ ] Sound customization

## 📝 License

MIT License - Feel free to use, modify, and distribute

## 👨‍💻 Developer

Created with ❤️ as a modern web application showcase

## 🤝 Contributing

Feel free to fork, improve, and submit pull requests!

## 📧 Contact & Support

For issues or suggestions, please open a GitHub issue or contact the developer.

---

**Enjoy your premium stopwatch experience! ⏱️✨**
