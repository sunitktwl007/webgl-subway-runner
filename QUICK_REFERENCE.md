# Infinite Runner - Quick Reference Guide

## 🎮 Game Controls

### Keyboard (Desktop)
| Action | Key | Alternative |
|--------|-----|-------------|
| Move Left | ← Arrow | A |
| Move Right | → Arrow | D |
| Jump | ↑ Arrow | W |
| Slide | ↓ Arrow | S |
| Pause/Resume | Space | ESC |

### Touch/Swipe (Mobile)
| Action | Gesture |
|--------|---------|
| Move Left | Swipe Left |
| Move Right | Swipe Right |
| Jump | Swipe Up |
| Slide | Swipe Down |
| Menu Navigation | Tap Buttons |

## 🎯 Scoring System

- **Distance**: 10 points per meter
- **Milestones**: Bonus points every 10 meters
- **Coins**: +500 points per coin collected
- **Speed Multiplier**: Score increases as game gets harder

## 🎨 Game Objects

### Player Character
- Animated 3D character
- Can jump (tap UP arrow)
- Can slide to avoid obstacles (tap DOWN arrow)
- Can change lanes (LEFT/RIGHT arrows)

### Obstacles
**Hazards (Avoid These)**
- **Red Barrier**: Standard obstacle, jump or change lanes
- **Purple Train**: Large, fast-moving threat, very dangerous
- **Orange Block**: Medium obstacle, slideable

**Collectibles (Grab These)**
- **Yellow Coins**: +500 points, emit sparkles when collected

## ⚙️ Game Settings

Open the Settings menu from the start screen:

### Audio Settings
- **Background Music** - Toggle on/off
- **Sound Effects** - Toggle on/off
- **Volume Slider** - Adjust overall volume (0-100%)

### Graphics Settings
- **Particle Effects** - Toggle dust and collision effects
  - Disable on slower devices for better performance

## 📊 Difficulty Progression

The game progressively becomes harder:

| Distance | Speed | Obstacle Spawn Rate |
|----------|-------|-------------------|
| 0-100m | 1.0x | Low |
| 100-500m | 1.5x | Medium |
| 500-1000m | 2.0x | High |
| 1000m+ | 2.5x+ | Very High |

## 💡 Tips & Tricks

1. **Early Preparation**: Look ahead and plan your moves in advance
2. **Lane Safety**: The middle lane is often the safest option
3. **Slide Smart**: Use slide (↓) to pass under low obstacles
4. **Jump Timing**: Jump early when approaching obstacles
5. **Collect Coins**: Take slight risks to grab yellow coins (+500 pts)
6. **Train Avoidance**: Trains are the deadliest obstacle, always avoid
7. **Momentum**: Don't waste time changing lanes unnecessarily
8. **Speed Control**: Higher speeds mean less reaction time
9. **Pause Strategy**: Pause when overwhelmed to plan next moves
10. **Practice**: Subsequent runs improve your instincts

## 🏆 High Score Tips

- **Safe Play**: Prioritize survival over coin collection
- **Lane Management**: Switch lanes smoothly and efficiently
- **Rhythm**: Develop a feel for obstacle timing
- **Endurance**: Longer runs = higher scores
- **Focus**: Minimize distractions while playing
- **Patterns**: Obstacles follow patterns, learn them

## 🐛 Troubleshooting

### Game Not Starting?
- Refresh the page (F5 or Cmd+R)
- Check browser console for errors (F12)
- Ensure JavaScript is enabled

### Lag or Low FPS?
- Disable particle effects in Settings
- Close other browser tabs
- Update your graphics drivers
- Try a different browser

### Audio Not Working?
- Check browser volume and system volume
- Enable sound effects in Settings
- Ensure Web Audio API is supported
- Try a different browser

### Controls Not Responding?
- Click on the game canvas first to focus it
- Check that keys aren't stuck
- Try touch controls if available
- Reload the page

## 📱 Mobile Tips

- **Swipe Area**: Swipe anywhere on the screen
- **Sensitivity**: Swipes need ~50px movement threshold
- **Portrait Mode**: Game is optimized for any orientation
- **Full Screen**: Use browser full-screen feature (F11) for immersion
- **Landscape**: Landscape mode may provide better control

## 🎬 Camera & View

- **Third-Person View**: Follow the player from behind
- **Perspective**: Camera looks slightly ahead (cinematic)
- **Smooth Following**: Camera uses smooth interpolation
- **Shake Effect**: Camera shakes on collisions for feedback

## 🔊 Audio Feedback

| Sound | Meaning |
|-------|---------|
| Ascending Beep | Jump initiated |
| Descending Beep | Slide activated |
| Harsh Buzz | Collision/Game Over |
| Ding / Sparkle | Coin collected |
| Descending Tones | Game Over |

## 📈 Stats

### What Your Score Represents
- **Score** = Distance (meters) × 10 + Bonus Points
- **Distance** = How far you traveled before collision
- **Speed** = Current game speed multiplier (starts at 1.0x)
- **High Score** = Best score saved in browser storage

### Performance Metrics
- **FPS**: Target 60 FPS (depends on hardware)
- **Particles**: Up to 500 simultaneous particles
- **Obstacles**: Up to 30 visible obstacles
- **Draw Calls**: Optimized for modern GPUs

## 🎓 Game Mechanics

### Physics
- **Gravity**: Constant downward acceleration
- **Jump**: Initial upward velocity that decays over time
- **Landing**: Character settles to ground when falling
- **Slide**: Reduces hitbox height for 0.5 seconds

### Collision
- **Detection**: Bounding box intersection testing
- **Response**: Immediate game over on contact
- **Slide Exception**: Sliding avoids most obstacles (trains excluded)
- **Coin Collection**: Coins are non-dangerous, auto-collect

### Spawning
- **Location**: Right edge of visible area (ahead of player)
- **Randomness**: Random lanes, types, and timing
- **Difficulty**: Spawn rate increases with game progression
- **Cleanup**: Old obstacles deleted when too far back

---

**Play Time**: Average session = 2-5 minutes
**Skill Ceiling**: High - Expert players can reach 10,000+ points
**Browser**: Modern browsers (Chrome, Firefox, Safari, Edge)

Have fun and beat that high score! 🏆
