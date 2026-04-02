# Infinite Runner - 3D GPU-Accelerated Web Game

A modern 3D endless runner game built with **Three.js** and **WebGL**, featuring high-quality graphics, smooth animations, and engaging gameplay mechanics similar to Subway Surfers.

![Game Preview](./preview.png)

## Features

### 🎮 Core Gameplay
- **Auto-running player** with forward momentum
- **3-lane system** with smooth lane switching (Left/Right arrows)
- **Jump mechanics** with realistic physics (Up arrow)
- **Slide mechanics** for obstacle avoidance (Down arrow)
- **Procedurally spawned obstacles** (barriers, trains, blocks)
- **Collectible coins** with particle effects
- **Collision detection** with realistic physics response
- **Progressive difficulty** - speed and obstacle density increase over time
- **Score system** based on distance traveled

### 🎨 Graphics & Visual Effects
- **GPU-accelerated 3D rendering** using Three.js WebGL
- **High-quality lighting system**:
  - Ambient lighting for global illumination
  - Directional lighting with shadows
  - Spotlight effects for atmosphere
- **Shadow mapping** for realistic depth
- **Material-based rendering**:
  - Metallic surfaces with varying roughness
  - Emissive materials for glowing effects
  - Standard physical materials for realistic appearance
- **Particle system**:
  - Dust trails during running
  - Explosion effects on collision
  - Sparkle effects on coin collection
- **Smooth animations**:
  - Character jumping and sliding animations
  - Obstacle pulsing and rotation
  - Camera shake on collision
  - Cinematic camera follow system
- **Motion effects**:
  - Camera follow with look-ahead
  - Dust particle trails

### 🎵 Audio
- **Dynamic sound effects**:
  - Jump sound (ascending beep)
  - Slide sound (descending beep)
  - Collision sound (harsh buzz)
  - Coin collection (ding sound)
  - Game over sound (sad tones)
- **Web Audio API** for procedurally generated sounds
- **Background music** with procedural loops
- **Volume controls** and toggle options

### 📱 Controls

#### Desktop
- **Arrow Keys** or **WASD**:
  - `←/A` - Move left
  - `→/D` - Move right
  - `↑/W` - Jump
  - `↓/S` - Slide
- **Space** - Pause/Resume
- **ESC** - Pause/Resume

#### Mobile
- **Swipe Left** - Move left
- **Swipe Right** - Move right
- **Swipe Up** - Jump
- **Swipe Down** - Slide
- **Touch** - Tap buttons on screen

### 🎯 User Interface
- **Start Menu**: Clean glassmorphism design with high score display
- **Game HUD**: Real-time score and speed display with modern styling
- **Game Over Screen**: Final statistics and restart options
- **Settings Menu**: Audio controls, particle effects toggle, volume adjustment
- **Pause Menu**: Resume or return to main menu
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### ⚙️ Technical Features
- **ES6 Modules**: Clean, organized code architecture
- **Object Pooling**: Efficient obstacle management
- **Optimized Rendering**: 60 FPS target (60+ on modern hardware)
- **Responsive Canvas**: Adapts to window resizing
- **LocalStorage**: High score persistence
- **Performance Optimized**:
  - Efficient particle system with buffer attributes
  - Frustum culling enabled
  - Optimized collision detection
  - Delta time-based physics for frame-rate independence

## Project Structure

```
Endless Runner (GPU acceleration)/
├── index.html          # Main HTML file
├── style.css           # Global styling and animations
├── main.js             # Entry point and initialization
└── modules/
    ├── GameEngine.js   # Core game logic and coordination
    ├── Player.js       # Player character and mechanics
    ├── Obstacles.js    # Obstacle generation and management
    ├── Controls.js     # Input handling (keyboard & touch)
    ├── Camera.js       # Camera system and cinematics
    ├── ParticleSystem.js # Particle effects rendering
    ├── AudioManager.js  # Sound effects and music
    └── UI.js           # User interface management
```

## How to Run

### Quick Start
1. **Clone or download** this project
2. **Open `index.html`** in a modern web browser
3. **Click "START GAME"** to begin playing

### Requirements
- Modern web browser with WebGL support:
  - Chrome/Edge 60+
  - Firefox 55+
  - Safari 12+
  - Mobile browsers (Chrome/Safari/Firefox)

### Local Server (Optional)
For best performance and to avoid CORS issues:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (http-server)
npx http-server

# Using live-server
npx live-server
```

Then visit: `http://localhost:8000`

## Gameplay Tips

1. **Stay in the center lane** - Safer position to react to obstacles
2. **Use slide strategically** - Great for low-hanging obstacles while running
3. **Jump early** - Jump before you reach obstacles for better control
4. **Collect coins** - Earn bonus points by collecting coins
5. **Keep eyes on the road** - Camera leads you slightly ahead
6. **Progressive difficulty** - Game speeds up as you progress, don't get overconfident!

## Game Mechanics

### Scoring
- **Base score**: 10 points per meter traveled
- **Bonus**: Milestone bonuses for every 10 meters
- **Coins**: +500 points per coin collected

### Difficulty Progression
- **Speed**: Increases by ~2% per 10 meters traveled
- **Obstacle spawn rate**: Increases over time
- **Obstacle variety**: More train obstacles (harder) appear as difficulty increases

### Physics
- **Gravity**: -0.02 units per frame²
- **Jump velocity**: 0.6 units per frame
- **Lane change speed**: 15% per frame (smooth interpolation)
- **Max speed**: 20 units per frame

## Performance Optimization

The game is optimized for 60 FPS on most modern devices:

- **Efficient particle system**: Uses buffer attributes for fast rendering
- **Object pooling**: Reuses obstacles whenever possible
- **Delta time physics**: Frame-rate independent movement
- **Shadow optimization**: PCF soft shadows with reasonable resolution
- **Viewport culling**: Removes far objects from rendering

### Performance Tips
- Use the latest browser version for best WebGL performance
- Disable particle effects on slower devices (Settings menu)
- Close other tabs/applications for smoother gameplay
- Use a dedicated GPU (not integrated graphics) for best experience

## Browser Compatibility

| Browser | Support | Performance |
|---------|---------|-------------|
| Chrome/Edge | ✅ Full | Excellent |
| Firefox | ✅ Full | Excellent |
| Safari | ✅ Full | Good |
| Mobile Chrome | ✅ Full | Very Good |
| Mobile Safari | ✅ Full | Good |
| IE 11 | ❌ Not supported | - |

## Code Highlights

### Modular Architecture
Each game system is in its own module for clean separation of concerns:
- **GameEngine**: Orchestrates all systems
- **Player**: Character model and physics
- **Obstacles**: Procedural generation and management
- **Controls**: Input handling with touch support
- **Camera**: Cinematic following and effects
- **ParticleSystem**: GPU-accelerated particle rendering
- **AudioManager**: Procedural sound generation
- **UI**: Menu and HUD management

### Key Technologies
- **Three.js**: WebGL abstraction and 3D rendering
- **Web Audio API**: Procedurally generated sound effects
- **GSAP**: Optional animations (included via CDN)
- **ES6 Modules**: Modern JavaScript code organization
- **Vanilla JavaScript**: No unnecessary dependencies

### Commentary
The code includes detailed comments explaining:
- Important game mechanics
- Physics calculations
- Collision detection logic
- Rendering optimizations
- Input handling systems

## Customization

### Adjust Game Difficulty
Edit values in `modules/GameEngine.js`:
```javascript
this.baseSpeed = 5;              // Starting speed
this.maxSpeed = 20;              // Maximum speed limit
this.speedIncreaseRate = 0.02;   // Speed increase rate
```

### Change Colors/Styling
Edit `style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... more colors */
}
```

### Modify Player Character
Edit `modules/Player.js` to change model, colors, or size:
```javascript
createMesh() {
    // Modify geometry, materials, and positioning
}
```

### Add New Obstacles
Edit `modules/Obstacles.js` to add custom obstacles:
```javascript
createNewObstacle() {
    // Create new geometry and material
}
```

## Known Limitations

1. **Sound**: Procedural sounds may vary in quality across browsers
2. **Mobile Performance**: Particle effects may reduce FPS on older mobile devices
3. **Shadow Quality**: Shadow maps trade quality for performance
4. **Capacity**: Game optimized for ~30 simultaneous obstacles

## Future Enhancement Ideas

- Upgrade power-ups with visual effects
- Different character skins and customization
- Leaderboard system (requires backend)
- Multiple game modes (time attack, survival)
- Procedural terrain generation
- Advanced shaders (glow, bloom, blur)
- Music tracks with multiple levels
- Social sharing functionality
- In-game shops and cosmetics

## Credits

- **Game Engine**: Three.js
- **Physics**: Custom implementation
- **Audio**: Web Audio API
- **Animation**: GSAP (optional)
- **Design**: Modern glassmorphism UI

## License

This game is provided as-is for educational and entertainment purposes. Feel free to modify and distribute as you see fit.

## Support

For issues or suggestions:
1. Check the browser console for error messages
2. Ensure WebGL is enabled in your browser
3. Try a different browser if problems persist
4. Clear browser cache and reload

---

**Enjoy the game! 🎮**

Happy running! Reach as far as you can and try to beat the high score.
