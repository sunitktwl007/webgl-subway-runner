/**
 * Main Entry Point - Infinite Runner 3D Game
 * A modern endless runner game using Three.js with GPU acceleration
 */

// Show status on page
function showStatus(message, isError = false) {
    const timeStamp = new Date().toLocaleTimeString();
    const fullMessage = `[${timeStamp}] ${message}`;
    console.log(fullMessage);
    const statusDiv = document.getElementById('debugStatus') || createDebugDiv();
    const line = document.createElement('div');
    line.textContent = fullMessage;
    line.style.color = isError ? 'red' : 'lime';
    line.style.padding = '3px 0';
    line.style.borderBottom = '1px solid ' + (isError ? 'red' : 'lime');
    statusDiv.appendChild(line);
    statusDiv.scrollTop = statusDiv.scrollHeight;
}

function createDebugDiv() {
    const div = document.createElement('div');
    div.id = 'debugStatus';
    div.style.cssText = 'position: fixed; top: 10px; right: 10px; background: black; padding: 15px; border: 2px solid lime; max-width: 450px; max-height: 400px; overflow-y: auto; font-family: monospace; z-index: 10000; font-size: 11px; box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);';
    document.body.appendChild(div);
    return div;
}

showStatus('⏳ Main script loading...');

// Check THREE.js with multiple attempts
let threeCheckAttempts = 0;
const threeCheckInterval = setInterval(() => {
    threeCheckAttempts++;
    if (typeof THREE !== 'undefined') {
        showStatus('✅ THREE.js loaded: ' + THREE.REVISION);
        clearInterval(threeCheckInterval);
    } else if (threeCheckAttempts > 20) {
        showStatus('❌ THREE.js failed to load after 10 seconds!', true);
        clearInterval(threeCheckInterval);
    }
}, 500);

import { GameEngine } from './modules/GameEngine.js';

showStatus('⏳ Importing GameEngine module...');

/**
 * Initialize the game when DOM is ready
 */
async function initializeGame() {
    try {
        showStatus('⏳ initializeGame() called');
        
        // Wait for Three.js to be available
        showStatus('⏳ Waiting for THREE.js library...');
        let attempt = 0;
        while (typeof THREE === 'undefined' && attempt < 100) {
            await new Promise(r => setTimeout(r, 50));
            attempt++;
        }
        
        if (typeof THREE === 'undefined') {
            showStatus('❌ THREE.js failed to load!', true);
            return;
        }
        
        showStatus('✅ THREE.js is ready');
        
        // Get canvas element
        showStatus('⏳ Looking for canvas element...');
        const canvas = document.getElementById('gameCanvas');
        
        if (!canvas) {
            showStatus('❌ Canvas element not found!', true);
            return;
        }
        
        showStatus('✅ Canvas found');
        showStatus('✅ Canvas size: ' + canvas.clientWidth + 'x' + canvas.clientHeight);
        
        // Create game engine
        showStatus('⏳ Creating GameEngine...');
        const gameEngine = new GameEngine(canvas);
        
        // Store reference for debugging
        window.gameEngine = gameEngine;
        
        showStatus('✅ GameEngine created successfully!');
        showStatus('🎮 Game is ready - Click START GAME button');
        showStatus('📊 Open console (F12) to see detailed logs');
        
        // Log game initialization
        console.log('%c🎮 Infinite Runner - 3D Game Engine Initialized', 
                    'color: #6366f1; font-size: 16px; font-weight: bold;');
        console.log('%cWebGL Renderer: ' + (gameEngine.renderer.capabilities.isWebGL2 ? 'WebGL2' : 'WebGL'),
                    'color: #8b5cf6;');
        console.log('%cGPU Acceleration: Enabled', 'color: #10b981;');
        console.log('%cPress F12 to open console and watch logs', 'color: #f59e0b;');
    } catch (error) {
        console.error('❌ Error initializing game:', error);
        showStatus('❌ ERROR: ' + error.message, true);
        showStatus('Stack: ' + error.stack, true);
    }
}

/**
 * Start initialization when DOM is ready
 */
showStatus('⏳ Checking DOM ready state: ' + document.readyState);

if (document.readyState === 'loading') {
    showStatus('⏳ DOM still loading, waiting for DOMContentLoaded event...');
    document.addEventListener('DOMContentLoaded', () => {
        showStatus('✅ DOMContentLoaded event fired');
        initializeGame();
    });
} else {
    showStatus('✅ DOM already loaded, initializing...'); 
    initializeGame();
}

/**
 * Handle visibility change (pause when tab inactive)
 */
document.addEventListener('visibilitychange', () => {
    if (window.gameEngine) {
        if (document.hidden && window.gameEngine.isRunning && !window.gameEngine.isPaused) {
            window.gameEngine.togglePause();
        }
    }
});

/**
 * Handle page unload to clean up resources
 */
window.addEventListener('beforeunload', () => {
    if (window.gameEngine) {
        window.gameEngine.dispose();
    }
});

// Export for potential module usage
export { GameEngine };
