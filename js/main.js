/**
 * Snake Game - Main Entry Point
 * Initializes the game and sets up all event listeners
 */

// Global game instance
let game = null;

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🐍 Snake Game Loading...');
    
    // Initialize game
    initGame();
    
    // Setup all event listeners
    setupEventListeners();
    
    // Setup settings
    setupSettings();
    
    // Setup modals
    setupModals();
    
    // Load leaderboard
    loadLeaderboard();
    
    console.log('✅ Snake Game Ready!');
});

/**
 * Initialize the game
 */
function initGame() {
    game = new SnakeGame('gameCanvas');
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Start button
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            game.audio.resumeAudioContext();
            game.audio.playSound('buttonClick');
            hideOverlay('startScreen');
            game.start();
        });
    }

    // Difficulty buttons
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            e.currentTarget.classList.add('active');
            
            // Set difficulty
            const difficulty = e.currentTarget.dataset.difficulty;
            game.setDifficulty(difficulty);
            game.audio.playSound('buttonClick');
        });
    });

    // Pause/Resume buttons
    const resumeBtn = document.getElementById('resumeBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            game.audio.playSound('buttonClick');
            game.resume();
        });
    }

    // Restart buttons
    const restartBtn = document.getElementById('restartBtn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            game.audio.playSound('buttonClick');
            game.restart();
        });
    }

    const playAgainBtn = document.getElementById('playAgainBtn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', () => {
            game.audio.playSound('buttonClick');
            
            // Save high score if applicable
            const playerNameInput = document.getElementById('playerName');
            if (playerNameInput && playerNameInput.value.trim()) {
                const state = game.getState();
                game.storage.saveHighScore(
                    playerNameInput.value.trim(),
                    state.score,
                    state.level,
                    game.difficulty
                );
                loadLeaderboard();
                playerNameInput.value = '';
            }
            
            game.restart();
        });
    }

    // Quit/Main Menu buttons
    const quitBtn = document.getElementById('quitBtn');
    if (quitBtn) {
        quitBtn.addEventListener('click', () => {
            game.audio.playSound('buttonClick');
            game.gameState = 'menu';
            hideAllOverlays();
            showOverlay('startScreen');
        });
    }

    const mainMenuBtn = document.getElementById('mainMenuBtn');
    if (mainMenuBtn) {
        mainMenuBtn.addEventListener('click', () => {
            game.audio.playSound('buttonClick');
            game.gameState = 'menu';
            hideAllOverlays();
            showOverlay('startScreen');
            loadLeaderboard();
        });
    }

    // Header buttons
    const soundBtn = document.getElementById('soundBtn');
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            const soundEffectsEnabled = game.audio.toggleSoundEffects();
            soundBtn.querySelector('.icon').textContent = soundEffectsEnabled ? '🔊' : '🔇';
            
            // Update the checkbox in settings
            const soundEffectsToggle = document.getElementById('soundEffects');
            if (soundEffectsToggle) {
                soundEffectsToggle.checked = soundEffectsEnabled;
            }
            
            // Play sound only if enabling
            if (soundEffectsEnabled) {
                game.audio.playSound('toggleOn');
            }
            
            game.storage.updateSetting('soundEffects', soundEffectsEnabled);
        });
    }

    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            game.audio.playSound('menuOpen');
            showModal('settingsModal');
        });
    }

    const helpBtn = document.getElementById('helpBtn');
    if (helpBtn) {
        helpBtn.addEventListener('click', () => {
            game.audio.playSound('menuOpen');
            showModal('helpModal');
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Don't trigger shortcuts when typing in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch(e.key) {
            case ' ':
            case 'Escape':
                if (game.gameState === 'playing' || game.gameState === 'paused') {
                    game.togglePause();
                    e.preventDefault();
                }
                break;
        }
    });

}

/**
 * Setup settings panel
 */
function setupSettings() {
    // Master volume
    const volumeSlider = document.getElementById('masterVolume');
    const volumeValue = document.getElementById('volumeValue');
    
    if (volumeSlider && volumeValue) {
        let lastSoundTime = 0;
        const soundThrottle = 100; // Play sound max every 100ms
        
        volumeSlider.addEventListener('input', (e) => {
            const volume = e.target.value / 100;
            game.audio.setVolume(volume);
            volumeValue.textContent = `${e.target.value}%`;
            
            // Throttled slider sound
            const now = Date.now();
            if (now - lastSoundTime > soundThrottle) {
                game.audio.playSound('sliderMove');
                lastSoundTime = now;
            }
        });
    }

    // Sound effects toggle
    const soundEffectsToggle = document.getElementById('soundEffects');
    if (soundEffectsToggle) {
        soundEffectsToggle.addEventListener('change', (e) => {
            game.audio.setSoundEffects(e.target.checked);
            
            // Update the sound button icon
            const soundBtn = document.getElementById('soundBtn');
            if (soundBtn) {
                soundBtn.querySelector('.icon').textContent = e.target.checked ? '🔊' : '🔇';
            }
            
            // Play toggle sound (only if enabling)
            if (e.target.checked) {
                game.audio.playSound('toggleOn');
            }
            
            game.storage.updateSetting('soundEffects', e.target.checked);
        });
    }

    // Particle effects toggle
    const particleToggle = document.getElementById('particleEffects');
    if (particleToggle) {
        particleToggle.addEventListener('change', (e) => {
            game.storage.updateSetting('particleEffects', e.target.checked);
            
            // Play toggle sound
            game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
        });
    }

    // Grid lines toggle
    const gridToggle = document.getElementById('gridLines');
    if (gridToggle) {
        gridToggle.addEventListener('change', (e) => {
            game.storage.updateSetting('gridLines', e.target.checked);
            
            // Play toggle sound
            game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
        });
    }

    // Theme selector
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
            const theme = e.target.value;
            applyTheme(theme);
            game.storage.updateSetting('theme', theme);
            
            // Play theme change sound
            game.audio.playSound('themeChange');
        });
    }

    // Control sensitivity
    const sensitivitySlider = document.getElementById('controlSensitivity');
    const sensitivityValue = document.getElementById('sensitivityValue');
    
    if (sensitivitySlider && sensitivityValue) {
        sensitivitySlider.addEventListener('input', (e) => {
            sensitivityValue.textContent = e.target.value;
            game.storage.updateSetting('controlSensitivity', parseInt(e.target.value));
        });
    }

    // Save settings button
    const saveSettingsBtn = document.getElementById('saveSettings');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            game.audio.playSound('buttonClick');
            hideModal('settingsModal');
        });
    }

    // Load saved settings
    loadSettings();
}

/**
 * Load saved settings
 */
function loadSettings() {
    const settings = game.storage.getSettings();

    // Apply volume
    const volumeSlider = document.getElementById('masterVolume');
    const volumeValue = document.getElementById('volumeValue');
    if (volumeSlider && volumeValue) {
        volumeSlider.value = settings.volume * 100;
        volumeValue.textContent = `${Math.round(settings.volume * 100)}%`;
    }

    // Apply toggles
    const soundEffectsToggle = document.getElementById('soundEffects');
    if (soundEffectsToggle) soundEffectsToggle.checked = settings.soundEffects;

    const particleToggle = document.getElementById('particleEffects');
    if (particleToggle) particleToggle.checked = settings.particleEffects;

    const gridToggle = document.getElementById('gridLines');
    if (gridToggle) gridToggle.checked = settings.gridLines;

    // Apply theme
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) themeSelect.value = settings.theme;
    applyTheme(settings.theme);

    // Apply sensitivity
    const sensitivitySlider = document.getElementById('controlSensitivity');
    const sensitivityValue = document.getElementById('sensitivityValue');
    if (sensitivitySlider && sensitivityValue) {
        sensitivitySlider.value = settings.controlSensitivity;
        sensitivityValue.textContent = settings.controlSensitivity;
    }

    // Apply sound effects state to sound button
    const soundBtn = document.getElementById('soundBtn');
    if (soundBtn) {
        soundBtn.querySelector('.icon').textContent = settings.soundEffects ? '🔊' : '🔇';
    }
}

/**
 * Apply theme
 */
function applyTheme(theme) {
    document.body.className = `theme-${theme}`;
}

/**
 * Setup modals
 */
function setupModals() {
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                game.audio.playSound('menuClose');
                hideModal(modal.id);
            }
        });
    });

    // Help modal close button
    const closeHelpBtn = document.getElementById('closeHelpBtn');
    if (closeHelpBtn) {
        closeHelpBtn.addEventListener('click', () => {
            game.audio.playSound('menuClose');
            hideModal('helpModal');
        });
    }

    // Click outside to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                game.audio.playSound('menuClose');
                hideModal(modal.id);
            }
        });
    });
}

/**
 * Load and display leaderboard
 */
function loadLeaderboard() {
    if (!game) return;
    const leaderboardManager = new LeaderboardManager(game.storage);
    leaderboardManager.render('leaderboardList');
}

/**
 * Show overlay
 */
function showOverlay(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (overlay) {
        overlay.classList.add('active');
    }
}

/**
 * Hide overlay
 */
function hideOverlay(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (overlay) {
        overlay.classList.remove('active');
    }
}

/**
 * Hide all overlays
 */
function hideAllOverlays() {
    document.querySelectorAll('.overlay').forEach(overlay => {
        overlay.classList.remove('active');
    });
}

/**
 * Show modal
 */
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Hide modal
 */
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Handle page visibility change (pause when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && game && game.gameState === 'playing') {
        game.pause();
    }
});

// Handle window resize
window.addEventListener('resize', Utils.debounce(() => {
    // Could adjust canvas size here if needed
    console.log('Window resized');
}, 250));

// Prevent context menu on canvas (for better mobile experience)
const canvas = document.getElementById('gameCanvas');
if (canvas) {
    canvas.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
}

console.log('🎮 Snake Game initialized successfully!');
