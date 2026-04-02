# 🎮 Infinite Runner - Installation & Startup Guide

Welcome to **Infinite Runner**, a high-performance 3D endless runner game built with Three.js WebGL!

## ✅ Quick Start (30 seconds)

### Step 1: Open the Game
```
Double-click: index.html
OR
Right-click index.html → Open with → [Your Browser]
```

### Step 2: Start Playing
Click the **"START GAME"** button

### Step 3: Have Fun!
- **Arrow Keys** or **WASD** to play
- **Swipe** on mobile devices

**That's it! You're ready to play! 🎮**

---

## 📋 System Requirements

### Minimum Requirements
- **Browser**: Chrome, Firefox, Safari, or Edge (2020 or newer)
- **RAM**: 512 MB available
- **GPU**: Any integrated or dedicated graphics card
- **Internet**: Not required (works offline)

### Recommended Requirements
- **Browser**: Latest Chrome or Firefox
- **GPU**: Dedicated graphics card (for 60+ FPS)
- **RAM**: 2GB or more
- **Display**: 1080p or higher, 60Hz+ refresh rate

### Browser Support

| Browser | Version | Support | Performance |
|---------|---------|---------|-------------|
| Chrome | 60+ | ✅ Full | Excellent |
| Firefox | 55+ | ✅ Full | Excellent |
| Safari | 12+ | ✅ Full | Very Good |
| Edge | 79+ | ✅ Full | Excellent |
| Mobile Chrome | Latest | ✅ Full | Very Good |
| Mobile Safari | Latest | ✅ Full | Good |

---

## 🚀 Detailed Installation

### Option 1: Direct Browser Open (Easiest)

**Windows:**
1. Navigate to the game folder
2. Double-click `index.html`
3. Browser opens automatically
4. Click "START GAME"

**Mac:**
1. Open Finder
2. Navigate to the game folder
3. Double-click `index.html`
4. Click "START GAME"

**Linux:**
1. File manager → Navigate to folder
2. Right-click `index.html` → Open With → [Browser]
3. Click "START GAME"

### Option 2: Drag & Drop (Windows/Mac)

1. Open your web browser
2. Drag `index.html` directly into the browser window
3. Release to load the game
4. Click "START GAME"

### Option 3: Using a Local Server (Recommended)

**Why?** Better performance, avoids some browser restrictions.

#### Using Python 3:
```bash
# Navigate to game folder in terminal/command prompt
cd "path/to/Endless Runner"

# Start server
python -m http.server 8000

# Open in browser: http://localhost:8000
```

#### Using Python 2:
```bash
python -m SimpleHTTPServer 8000
# Open in browser: http://localhost:8000
```

#### Using Node.js (if installed):
```bash
# Install http-server globally (one time)
npm install -g http-server

# Start server in game folder
http-server

# Open the URL shown in terminal
```

#### Using Live Server (VS Code):
1. Open game folder in VS Code
2. Install extension: `Live Server`
3. Right-click `index.html` → "Open with Live Server"
4. Browser opens automatically

### Option 4: Try Online (No Installation)

If you want to test without installing, you can:
1. Upload files to any free web hosting
2. Visit the hosting URL
3. Or use services like CodePen, Replit, or GitHub Pages

---

## 🎮 First Time Playing

### Initial Setup (2 minutes)

1. **Open the game** - Load `index.html` in browser
2. **See the menu** - Sleek glassmorphism design appears
3. **Check high score** - Displayed on start menu
4. **Review settings** (optional) - Click "SETTINGS"
5. **Click START GAME** - Begin your first run!

### Controls Reference

**Desktop:**
- `←` / `A` = Move Left
- `→` / `D` = Move Right  
- `↑` / `W` = Jump
- `↓` / `S` = Slide
- `SPACE` / `ESC` = Pause

**Mobile:**
- Swipe LEFT = Move Left
- Swipe RIGHT = Move Right
- Swipe UP = Jump
- Swipe DOWN = Slide
- Tap buttons = Menu navigation

### Your First Game

**Goal**: Survive as long as possible, avoid red obstacles!

**Basic Strategy:**
1. Stay in the center lane to react faster
2. Jump over red barriers (↑)
3. Change lanes to avoid obstacles (← →)
4. Collect yellow coins for bonus points
5. Watch out for purple trains - they're deadly!

**Expected First Run**: 30 seconds to 2 minutes (totally normal!)

---

## ⚙️ Browser Settings

### Enable JavaScript (Required)

**Chrome:**
1. Click menu (⋮) → Settings
2. Privacy and security → Site Settings
3. JavaScript → Enabled

**Firefox:**
1. Type `about:config` in address bar
2. Search "javascript.enabled"
3. Toggle to `true` if false

**Safari:**
1. Preferences → Security
2. ✓ Enable JavaScript

**Edge:**
1. Settings → Privacy, search, and services
2. JavaScript → Enabled

### Enable WebGL (For Graphics)

**Chrome/Edge/Firefox:**
Usually enabled by default, but to check:
1. Type in address bar: `chrome://gpu` (or `about:support` for Firefox)
2. Look for "WebGL: Hardware accelerated" 
3. If disabled, enable graphics hardware acceleration in settings

### Disable Pop-ups (Recommended)

Most browsers block pop-ups by default. Game won't need any, so you're good!

---

## 🎵 Audio Setup

### Enable Audio

The game generates sounds procedurally (no audio files to download).

**Check System Volume:**
1. Desktop volume control
2. Browser volume (speaker icon on tab)
3. Ensure not muted

**Browser Audio Permission:**
Most browsers auto-allow audio for local files. If prompted:
- Click "Allow" to enable sound

**Troubleshooting Audio:**
- Check browser console (F12) for errors
- Try different browser
- Disable extensions that might block audio

---

## 📊 Performance Tips

### For Smooth 60 FPS Gameplay

1. **Close other tabs** - Reduces competition for resources
2. **Disable extensions** - Can slow down browser
3. **Update graphics driver** - Better GPU performance
4. **Use full-screen** (F11) - Slightly better performance
5. **Disable particle effects** (Settings) - If FPS drops
6. **Close other programs** - More RAM available
7. **Restart browser** - Clears memory

### Check Your FPS

**In the game console** (optional):
1. Press F12 to open Developer Tools
2. Console tab
3. Look for "FPS: XX" logs (if debug enabled)

**You should see:** 60 FPS on modern hardware

**If you get:** 30-40 FPS - Still playable, try optimization tips
**If you get:** Below 30 FPS - Disable particles or close tabs

---

## 📁 File Structure Explanation

```
Endless Runner (GPU acceleration)/
│
├── index.html                  # Main game file - OPEN THIS
├── style.css                   # Game styling (don't edit unless you know CSS)
├── main.js                     # Game initialization
│
├── modules/                    # Game components (don't move)
│   ├── GameEngine.js           # Main game loop
│   ├── Player.js               # Character
│   ├── Obstacles.js            # Obstacles/coins
│   ├── Controls.js             # Input handling
│   ├── Camera.js               # Camera system
│   ├── ParticleSystem.js       # Visual effects
│   ├── AudioManager.js         # Sounds
│   └── UI.js                   # Menus/HUD
│
└── Documentation files...      # Guides and references
```

**IMPORTANT:** Keep all files in same folder structure. Don't move or rename the `modules` folder!

---

## 🆘 Troubleshooting

### "Game Won't Load"

**Check 1:** Is `index.html` in the same folder as `modules/` folder?
- ✅ Save should work
- ❌ Move game folder to fix

**Check 2:** Does browser show any errors?
- Open console: F12 → Console tab
- Look for red error messages
- Copy/paste error in search engine

**Check 3:** Did the page load at all?
- Try different browser
- Clear browser cache (Ctrl+Shift+Delete)
- Reload page (Ctrl+F5)

**Check 4:** Is JavaScript enabled?
- See "Browser Settings" section above
- Game requires JavaScript to run

### "Game Loads But Won't Start"

1. Click button - nothing happens?
2. Try clicking in the game area first
3. Check console (F12) for errors
4. Try different browser

### "Graphics Look Bad / No Shadows"

- GPU/graphics driver issue
- Update your graphics driver
- Try disabling hardware acceleration
- Try different browser

### "Game Is Laggy / Low FPS"

1. Close other browser tabs
2. Disable extensions
3. Disable particles (Settings → Particle Effects)
4. Restart browser
5. Update graphics driver
6. Try different browser

### "Controls Don't Work"

**Keyboard not responding:**
1. Click in game area to focus
2. Try WASD instead of arrow keys
3. Try different keyboard layout

**Mobile swipes not working:**
1. Use longer swipes (more distance)
2. Ensure you start and end on game area
3. Use two hands if needed
4. Try both landscape and portrait

### "Audio Issues"

1. Check system volume
2. Check browser tab volume (speaker icon)
3. Try different browser
4. Check console (F12) for Web Audio errors

### Still Having Issues?

1. **Check browser console for error messages** (F12)
2. **Try a completely different browser**
3. **Clear browser cache** (Ctrl+Shift+Delete)
4. **Make sure all files are in correct location**
5. **Verify internet connection (or use offline)**

---

## 🎯 Game Controls Quick Reference

| Action | Desktop | Mobile |
|--------|---------|--------|
| Move Left | ← or A | Swipe ← |
| Move Right | → or D | Swipe → |
| Jump | ↑ or W | Swipe ↑ |
| Slide | ↓ or S | Swipe ↓ |
| Pause | SPACE or ESC | Tap Pause Button |
| Menu | ESC | Tap Menu Button |

---

## 📈 Next Steps After Installation

### After Getting the Game Running:

1. **Play your first game!** - Get familiar with controls (1-2 minutes)
2. **Read QUICK_REFERENCE.md** - Learn tips and scoring
3. **Adjust settings** - Music, sound, particles
4. **Practice** - Improve your high score
5. **Read ADVANCED_TIPS.md** - Master the game
6. **Customize** (optional) - See DEVELOPER_GUIDE.md

---

## 💾 Saving Your Progress

### High Score Storage

Your high score is automatically saved in browser storage:
- ✅ Persists between sessions
- ✅ Works offline
- ✅ Lost only if browser storage cleared

**To preserve high score:**
- Don't clear browser data/cache
- Or use different browser profile

### Backup Your High Score

```javascript
// In browser console (F12):
localStorage.getItem('infiniteRunner_highScore')
```

---

## 🔒 Privacy & Security

This game:
- ✅ Runs entirely offline/locally
- ✅ Doesn't collect any data
- ✅ Doesn't use external servers
- ✅ Doesn't require login
- ✅ Doesn't track your activity
- ✅ Is completely free

---

## 🎨 Customization (Optional)

Want to modify the game? See **DEVELOPER_GUIDE.md** for:
- Changing game difficulty
- Adjusting colors
- Adding new features
- Modifying sounds
- And much more!

---

## 📚 Documentation Files

Included with your game:

- **README.md** - Comprehensive feature list and guide
- **QUICK_REFERENCE.md** - Controls and quick tips
- **ADVANCED_TIPS.md** - Strategies and expert techniques
- **DEVELOPER_GUIDE.md** - Customization and modification
- **PROJECT_SUMMARY.md** - Technical overview
- **INSTALLATION.md** (this file) - Setup instructions

---

## ✨ Final Checklist

Before you start playing:

- [ ] All game files downloaded/extracted
- [ ] `modules/` folder is in same directory as `index.html`
- [ ] Browser supports WebGL (Chrome/Firefox/Safari/Edge)
- [ ] JavaScript is enabled
- [ ] You can open `index.html` in your browser
- [ ] Game loads and shows menu
- [ ] Audio working (if desired)
- [ ] Controls responding to input

**If all checks pass: You're ready to play! 🎮**

---

## 🎉 Let's Play!

When you're ready:

1. Open `index.html` in your browser
2. Click **"START GAME"**
3. Use arrow keys or swipe to control
4. Survive as long as possible
5. Beat your high score!

**Enjoy Infinite Runner! May your runs be epic and your scores legendary! 🏆**

---

### Need Help?

- **Browser issue?** → Restart browser and try again
- **Controls not working?** → Click on game area first
- **Low performance?** → Disable particles in settings
- **Want to customize?** → Read DEVELOPER_GUIDE.md

---

**Version 1.0 - 2024**
*A modern 3D endless runner game built with Three.js*
