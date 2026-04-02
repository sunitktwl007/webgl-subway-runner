# Developer Guide - Customization & Extension

## 🔧 For Developers: Customizing Your Game

This guide explains how to modify and extend the Infinite Runner game with custom features.

## Project Architecture Overview

```
GameEngine (main coordinator)
├── Player (character and physics)
├── ObstacleManager (spawning and management)
├── Controls (input handling)
├── Camera (view and cinematic effects)
├── ParticleSystem (visual effects)
├── AudioManager (sound effects)
├── UI (menus and HUD)
└── THREE.Renderer (WebGL output)
```

## Modifying Game Variables

### Game Speed & Difficulty

**File**: `modules/GameEngine.js` (lines 41-46)

```javascript
// Current values
this.baseSpeed = 5;              // Starting speed (units/frame)
this.maxSpeed = 20;              // Maximum speed cap
this.speedIncreaseRate = 0.02;   // Speed increase per meter (0.02 = 2% per 100m)

// Examples of custom difficulties:
// - Easy: baseSpeed=3, maxSpeed=12, rate=0.01
// - Normal: baseSpeed=5, maxSpeed=20, rate=0.02 (current)
// - Hard: baseSpeed=7, maxSpeed=30, rate=0.03
// - Extreme: baseSpeed=10, maxSpeed=40, rate=0.04
```

### Obstacle Spawning

**File**: `modules/Obstacles.js` (lines 204-207)

```javascript
// In ObstacleManager constructor
this.spawnChance = 0.4;        // 0-1, probability of spawning obstacle
this.minSpawnDistance = 3;     // Minimum meters between obstacle groups
this.coinChance = 0.2;         // 0-1, probability instead of regular obstacle

// To make harder:
this.spawnChance = 0.7;        // More obstacles
this.minSpawnDistance = 2;     // Closer together
this.coinChance = 0.1;         // Fewer coins

// To make easier:
this.spawnChance = 0.3;        // Fewer obstacles
this.minSpawnDistance = 4;     // More spacing
this.coinChance = 0.3;         // More coins
```

### Player Physics

**File**: `modules/Player.js` (lines 16-22)

```javascript
this.speed = 5;                // Forward movement speed
this.jumpForce = 0.6;          // Jump power (higher = jump higher)
this.gravity = -0.02;          // Gravity strength (negative = down)
this.slideSpeed = 0.5;         // Slide duration/speed
this.laneChangeSpeed = 0.15;   // Lane switch smoothness (0-1, higher = faster)

// For arcade feel: Higher jump, faster lane changes
this.jumpForce = 0.8;          // Jump higher
this.laneChangeSpeed = 0.25;   // Switch lanes faster

// For realistic feel: Lower jump, slower lane changes
this.jumpForce = 0.4;          // Nearly double-jump height
this.laneChangeSpeed = 0.08;   // Sluggish lane changes
```

### Scoring System

**File**: `modules/GameEngine.js` (line 104)

```javascript
// Current scoring
this.score = this.distance * 10;  // 10 points per meter traveled

// Examples:
// More aggressive: this.distance * 15
// More relaxed: this.distance * 5
// Exponential: Math.pow(this.distance, 1.1) * 5

// Add coin collection bonus (around line 283)
// Currently: this.score += 500;  // Per coin
// Try: this.score += 1000;       // Double rewards
// Or: this.score += this.distance / 2;  // Scale with distance
```

## Adding New Features

### Add a New Obstacle Type

**File**: `modules/Obstacles.js` (add before line 70)

```javascript
// In Obstacle class, add new method:
createSpinner() {
    const geometry = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 16);
    const material = new THREE.MeshStandardMaterial({
        color: 0xff0000,
        metalness: 0.8,
        roughness: 0.2,
    });
    
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.position.set(this.position.x, 0.5, this.position.z);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    
    this.width = 1;
    this.scene.add(this.mesh);
    this.boundingBox = new THREE.Box3().setFromObject(this.mesh);
}

// Modify createMesh() method (line 20):
createMesh() {
    if (this.type === 'barrier') {
        this.createBarrier();
    } else if (this.type === 'spinner') {  // Add this
        this.createSpinner();
    }
    // ... rest of types
}

// Add spinner to update() method (around line 131):
} else if (this.type === 'spinner') {
    this.mesh.rotation.y += 0.1;
}

// Add to obstacle randomization in trySpawnObstacle() (line 224):
if (Math.random() < 0.1) {
    type = 'spinner';
}
```

### Add Power-ups/Boosts

**File**: `modules/GameEngine.js` (add in checkCollisions method)

```javascript
// Add power-up type handling:
collectPowerUp(powerUp) {
    if (powerUp.type === 'shield') {
        this.player.hasShield = true;
        setTimeout(() => this.player.hasShield = false, 10000); // 10 sec
    } else if (powerUp.type === 'speedBoost') {
        this.speed *= 1.5;
        setTimeout(() => this.speed /= 1.5, 5000);
    } else if (powerUp.type === 'slowMotion') {
        // Slow down obstacle spawn rate
        this.obstacleManager.minSpawnDistance *= 2;
        setTimeout(() => {
            this.obstacleManager.minSpawnDistance /= 2;
        }, 8000);
    }
}

// Modify collision handling to allow survival with shield:
if (this.player.hasShield) {
    this.player.hasShield = false;
    // Play shield effect instead of dying
} else {
    this.handleCollision(obstacle);
}
```

### Add Score Multiplier

**File**: `modules/GameEngine.js` (line 41)

```javascript
// Add to constructor:
this.scoreMultiplier = 1.0;

// Add to update() method after score calculation:
// Multiply certain conditions
if (this.player.isSliding) {
    this.scoreMultiplier = 1.5;  // Bonus for sliding
} else if (this.frameCount % 60 === 0) {
    this.scoreMultiplier = 1.0;  // Reset per second
}

this.score = this.distance * 10 * this.scoreMultiplier;
```

### Add Combo System

**File**: `modules/GameEngine.js`

```javascript
// In constructor:
this.combo = 0;
this.comboTimer = 0;

// In collectCoin():
this.combo++;
this.comboTimer = 2; // 2 seconds to continue combo
this.score += 500 * this.combo; // Exponential rewards

// In update():
if (this.comboTimer > 0) {
    this.comboTimer -= this.deltaTime;
} else if (this.combo > 0) {
    this.combo = 0;
}
```

## Modifying Graphics

### Change Player Color

**File**: `modules/Player.js` (line 35)

```javascript
const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x6366f1,        // Change this hex color
    metalness: 0.3,
    roughness: 0.4,
    emissive: 0x6366f1,
    emissiveIntensity: 0.1,
});

// Color suggestions:
// 0xFF0000 - Red
// 0x00FF00 - Green
// 0x0000FF - Blue
// 0xFFFF00 - Yellow
// 0xFF00FF - Magenta
// 0x00FFFF - Cyan
```

### Change Obstacle Colors

**File**: `modules/Obstacles.js`

```javascript
// Barrier (line 54):
color: 0xef4444,  // Currently red
// Try: 0xff6b6b, 0xff4444, 0xcc0000

// Train (line 96):
color: 0x7c3aed,  // Currently purple
// Try: 0xff00ff, 0x8b008b, 0x9370db

// Block (line 125):
color: 0xf59e0b,  // Currently orange
// Try: 0xffa500, 0xff8c00, 0xff7f50

// Coin (line 153):
color: 0xfbbf24,  // Currently gold
// Try: 0xffd700, 0xffa500, 0xffb347
```

### Modify Lighting

**File**: `modules/GameEngine.js` (lines 66-98)

```javascript
// Ambient light intensity (line 68):
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
// Change 0.6 to higher (0.8) for brighter, lower (0.4) for darker

// Directional light intensity (line 72):
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
// Change 0.8 similarly

// Change light colors:
new THREE.AmbientLight(0xff0000, 0.6);  // Red ambient light
new THREE.DirectionalLight(0x00ff00, 0.8); // Green directional

// Spotlight color (line 87):
const spotlight = new THREE.SpotLight(0x6366f1, 0.5);
// Change 0x6366f1 to different color
```

## Modifying Audio

### Add Custom Sound

**File**: `modules/AudioManager.js`

```javascript
// Create new sound in createSoundEffects():
this.sounds.pickup = () => this.playPickupSound();

// Add the sound function:
playPickupSound() {
    if (!this.soundEnabled || !this.audioContext) return;
    
    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.3);
    
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0, now + 0.3);
    
    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    
    osc.start(now);
    osc.stop(now + 0.3);
}

// Call it from game: this.audioManager.playSound('pickup');
```

## UI Customization

### Change Menu Text

**File**: `index.html`

```html
<!-- Line 16: Change title -->
<h1 class="game-title">Your Game Name Here</h1>

<!-- Line 17: Change subtitle -->
<p class="subtitle">Your Tagline</p>

<!-- Line 18: Change button text -->
<button id="startBtn" class="btn btn-primary">PLAY GAME</button>
```

### Change Theme Colors

**File**: `style.css` (lines 8-18)

```css
:root {
    --primary-color: #6366f1;      /* Main color */
    --secondary-color: #8b5cf6;    /* Secondary */
    --accent-color: #ec4899;       /* Accent */
    --dark-bg: #0f172a;            /* Background */
    --text-primary: #ffffff;       /* Text color */
    --text-secondary: #cbd5e1;     /* Secondary text */
    --success: #10b981;            /* Success/gain color */
    --danger: #ef4444;             /* Danger/loss color */
    --warning: #f59e0b;            /* Warning color */
}

/* Modern theme example: */
:root {
    --primary-color: #1abc9c;      /* Teal */
    --secondary-color: #3498db;    /* Blue */
    --accent-color: #e74c3c;       /* Red */
    /* ... */
}
```

## Debugging & Optimization

### Enable Debug Mode

**File**: `modules/GameEngine.js` (add to constructor)

```javascript
this.debug = true;  // Set to true for debugging

// In update():
if (this.debug) {
    console.log(
        'Score:', Math.floor(this.score),
        'Speed:', this.speed.toFixed(2),
        'Obstacles:', this.obstacleManager.obstacles.length,
        'Particles:', this.particleSystem.particles.length
    );
}
```

### Monitor Performance

**File**: `main.js` (add after initialization)

```javascript
// Monitor FPS
let frames = 0;
let lastTime = Date.now();

setInterval(() => {
    const now = Date.now();
    const fps = Math.round(frames * 1000 / (now - lastTime));
    console.log('FPS:', fps);
    frames = 0;
    lastTime = now;
}, 1000);

// In game loop, increment: frames++;
```

### Check Memory Usage

```javascript
// In browser console:
performance.memory  // Shows memory usage
console.time('game-update');
// ... code to test ...
console.timeEnd('game-update');
```

## Advanced Customization

### Add Multiple Lanes

**File**: `modules/Player.js`

```javascript
// Change lane system from 3 to 5 lanes:
this.laneWidth = 1.5;  // Make lanes narrower - was 2
// Update PlayerMesh positions to accommodate

// In GameEngine/Obstacles:
// Update obstacle grouping and positioning
for (let lane = 0; lane < 5; lane++) {  // Changed from 3
    const x = (lane - 2) * this.laneWidth;
    // ... spawn obstacle
}
```

### Add Game Modes

**File**: `modules/GameEngine.js`

```javascript
// Add mode selection
this.gameMode = 'classic';  // or 'timeattack', 'survival'

// Modify game loop based on mode:
if (this.gameMode === 'timeattack') {
    this.timeRemaining -= deltaTime;
    if (this.timeRemaining <= 0) {
        this.endGame();
    }
} else if (this.gameMode === 'survival') {
    // Different rules
}
```

### Add Levels/Stages

```javascript
// Add level progression
this.currentLevel = 1;
this.levelThresholds = [0, 500, 1500, 3000, 5000];

// In update():
if (this.score > this.levelThresholds[this.currentLevel]) {
    this.currentLevel++;
    this.levelUp();
    this.obstacleManager.increaseDifficulty(this.currentLevel);
}
```

## Testing Your Changes

### Test Checklist
- [ ] Game still loads without errors
- [ ] Controls respond correctly
- [ ] Obstacles spawn and move
- [ ] Collisions work properly
- [ ] Score updates correctly
- [ ] Audio plays without distortion
- [ ] Particles display properly
- [ ] UI responsive on mobile
- [ ] FPS remains 60+ (or acceptable)
- [ ] High score saves/loads correctly

### Browser Testing
```javascript
// In console, test specific items:

// Test player position
console.log(gameEngine.player.position);

// Test obstacle manager
console.log(gameEngine.obstacleManager.obstacles);

// Test score
console.log(gameEngine.score);

// Test camera
console.log(gameEngine.camera.camera.position);

// Check for errors
// Press F12 → Console tab to see all errors
```

## Common Modifications Summary

| Change | File | Location | Difficulty |
|--------|------|----------|-----------|
| Game speed | GameEngine.js | Constructor | Easy |
| Colors | Player.js, Obstacles.js, style.css | Various | Easy |
| Difficulty | Obstacles.js | ObstacleManager | Easy |
| New obstacle | Obstacles.js | createMesh() | Medium |
| New sound | AudioManager.js | createSoundEffects() | Medium |
| Scoring | GameEngine.js | update() | Medium |
| Game mode | GameEngine.js | Constructor | Hard |
| Physics | Player.js | update() | Hard |
| Rendering | GameEngine.js | initScene() | Hard |

## Performance Optimization Tips

### Reduce Lag
1. Disable particle effects
2. Lower shadow map resolution
3. Reduce obstacle count
4. Simplify geometries
5. Use fewer lights

### Improve Frame Rate
```javascript
// In GameEngine.initScene():
// Lower shadow quality
this.renderer.shadowMap.type = THREE.BasicShadowMap;  // Not PCF

// Limit particle max
// In ParticleSystem constructor:
this.maxParticles = 200;  // Was 500

// Reduce spawn rate
// In ObstacleManager
this.spawnChance = 0.25;  // Was 0.4
```

## Deployment Checklist

Before sharing your modified game:
- [ ] Remove debug logging
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Check all audio/effects work
- [ ] Verify high score saving works
- [ ] Optimize performance
- [ ] Update documentation
- [ ] Create backup of original

---

**Happy customizing! Feel free to make this game truly yours! 🎮✨**
