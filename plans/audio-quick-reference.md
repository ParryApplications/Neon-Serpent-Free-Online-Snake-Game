# Snake Game - Audio Implementation Quick Reference

## 🎯 Implementation Checklist

### Phase 1: Audio Assets Setup
- [ ] Create `assets/audio/` directory structure
- [ ] Source/generate 21 sound effect files
- [ ] Source/generate 2 background music tracks
- [ ] Convert to multiple formats (MP3, OGG)
- [ ] Optimize file sizes (< 50KB per SFX, < 500KB per music)
- [ ] Test audio files in browser

### Phase 2: AudioManager Updates
- [ ] Update sound definitions in [`js/audio.js`](../js/audio.js:20-51)
- [ ] Add new sound types: `directionChange`, `toggleOn`, `toggleOff`, `sliderMove`, `themeChange`
- [ ] Implement music state management
- [ ] Add audio sprite support (optional)
- [ ] Test audio loading and playback

### Phase 3: Controls Integration
- [ ] Add sound to keyboard controls ([`js/controls.js`](../js/controls.js:30-39))
- [ ] Add sound to D-pad buttons ([`js/controls.js`](../js/controls.js:45-69))
- [ ] Add sound to swipe gestures ([`js/controls.js`](../js/controls.js:94-132))
- [ ] Test on mobile and desktop

### Phase 4: UI Integration
- [ ] Add sound to theme selector ([`js/main.js`](../js/main.js:228-234))
- [ ] Add sound to volume slider ([`js/main.js`](../js/main.js:186-192))
- [ ] Add sound to checkboxes ([`js/main.js`](../js/main.js:196-224))
- [ ] Test all settings interactions

### Phase 5: Game Integration
- [ ] Add movement sound ([`js/game.js`](../js/game.js:158-159))
- [ ] Add background music to game start ([`js/game.js`](../js/game.js:92-117))
- [ ] Add music management to game over ([`js/game.js`](../js/game.js:299-323))
- [ ] Test gameplay audio flow

### Phase 6: Testing & Optimization
- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on iOS and Android devices
- [ ] Measure performance impact
- [ ] Optimize based on findings
- [ ] User acceptance testing

---

## 📁 Required Audio Files

### Sound Effects (19 files)

| File Name | Location | Duration | Size Target |
|-----------|----------|----------|-------------|
| `move.mp3` | `assets/audio/movement/` | 50-100ms | < 10KB |
| `direction-change.mp3` | `assets/audio/movement/` | 30-50ms | < 10KB |
| `eat-food.mp3` | `assets/audio/food/` | 150-200ms | < 20KB |
| `eat-special.mp3` | `assets/audio/food/` | 250-300ms | < 25KB |
| `game-start.mp3` | `assets/audio/game-states/` | 500-800ms | < 40KB |
| `level-up.mp3` | `assets/audio/game-states/` | 800-1200ms | < 50KB |
| `pause.mp3` | `assets/audio/game-states/` | 300ms | < 20KB |
| `resume.mp3` | `assets/audio/game-states/` | 300ms | < 20KB |
| `collision.mp3` | `assets/audio/game-states/` | 400ms | < 30KB |
| `game-over.mp3` | `assets/audio/game-states/` | 1000-1500ms | < 50KB |
| `high-score.mp3` | `assets/audio/game-states/` | 2000ms | < 50KB |
| `button-click.mp3` | `assets/audio/ui/` | 50-80ms | < 10KB |
| `menu-open.mp3` | `assets/audio/ui/` | 200ms | < 15KB |
| `menu-close.mp3` | `assets/audio/ui/` | 200ms | < 15KB |
| `toggle-on.mp3` | `assets/audio/ui/` | 100ms | < 10KB |
| `toggle-off.mp3` | `assets/audio/ui/` | 100ms | < 10KB |
| `slider-move.mp3` | `assets/audio/ui/` | 30ms | < 5KB |
| `theme-change.mp3` | `assets/audio/ui/` | 300ms | < 20KB |
| `achievement.mp3` | `assets/audio/achievements/` | 1000ms | < 50KB |
| `power-up.mp3` | `assets/audio/achievements/` | 500ms | < 30KB |
| `power-up-end.mp3` | `assets/audio/achievements/` | 300ms | < 20KB |

### Background Music (2 files)

| File Name | Location | Duration | Size Target |
|-----------|----------|----------|-------------|
| `bg-music-gameplay.mp3` | `assets/audio/music/` | 60-120s loop | < 500KB |
| `bg-music-menu.mp3` | `assets/audio/music/` | 60-120s loop | < 400KB |

**Total Size Target**: < 1.5MB for all audio assets

---

## 🔧 Code Snippets

### 1. Update AudioManager Sound Definitions

**File**: [`js/audio.js`](../js/audio.js:20-51)

```javascript
this.soundDefinitions = {
    // Movement sounds
    move: { 
        url: 'assets/audio/movement/move.mp3', 
        volume: 0.15, 
        loop: false 
    },
    directionChange: { 
        url: 'assets/audio/movement/direction-change.mp3', 
        volume: 0.25, 
        loop: false 
    },
    
    // Food collection sounds
    eatFood: { 
        url: 'assets/audio/food/eat-food.mp3', 
        volume: 0.5, 
        loop: false 
    },
    eatSpecial: { 
        url: 'assets/audio/food/eat-special.mp3', 
        volume: 0.6, 
        loop: false 
    },
    
    // Game state sounds
    gameStart: { 
        url: 'assets/audio/game-states/game-start.mp3', 
        volume: 0.5, 
        loop: false 
    },
    levelUp: { 
        url: 'assets/audio/game-states/level-up.mp3', 
        volume: 0.7, 
        loop: false 
    },
    collision: { 
        url: 'assets/audio/game-states/collision.mp3', 
        volume: 0.8, 
        loop: false 
    },
    gameOver: { 
        url: 'assets/audio/game-states/game-over.mp3', 
        volume: 0.7, 
        loop: false 
    },
    highScore: { 
        url: 'assets/audio/game-states/high-score.mp3', 
        volume: 0.8, 
        loop: false 
    },
    pause: { 
        url: 'assets/audio/game-states/pause.mp3', 
        volume: 0.4, 
        loop: false 
    },
    resume: { 
        url: 'assets/audio/game-states/resume.mp3', 
        volume: 0.4, 
        loop: false 
    },
    
    // UI sounds
    buttonClick: { 
        url: 'assets/audio/ui/button-click.mp3', 
        volume: 0.3, 
        loop: false 
    },
    menuOpen: { 
        url: 'assets/audio/ui/menu-open.mp3', 
        volume: 0.3, 
        loop: false 
    },
    menuClose: { 
        url: 'assets/audio/ui/menu-close.mp3', 
        volume: 0.3, 
        loop: false 
    },
    toggleOn: { 
        url: 'assets/audio/ui/toggle-on.mp3', 
        volume: 0.25, 
        loop: false 
    },
    toggleOff: { 
        url: 'assets/audio/ui/toggle-off.mp3', 
        volume: 0.25, 
        loop: false 
    },
    sliderMove: { 
        url: 'assets/audio/ui/slider-move.mp3', 
        volume: 0.15, 
        loop: false 
    },
    themeChange: { 
        url: 'assets/audio/ui/theme-change.mp3', 
        volume: 0.35, 
        loop: false 
    },
    
    // Achievement sounds
    achievement: { 
        url: 'assets/audio/achievements/achievement.mp3', 
        volume: 0.7, 
        loop: false 
    },
    powerUp: { 
        url: 'assets/audio/achievements/power-up.mp3', 
        volume: 0.6, 
        loop: false 
    },
    powerUpEnd: { 
        url: 'assets/audio/achievements/power-up-end.mp3', 
        volume: 0.4, 
        loop: false 
    },
    
    // Background music
    bgMusicGameplay: { 
        url: 'assets/audio/music/bg-music-gameplay.mp3', 
        volume: 0.25, 
        loop: true 
    },
    bgMusicMenu: { 
        url: 'assets/audio/music/bg-music-menu.mp3', 
        volume: 0.2, 
        loop: true 
    }
};
```

### 2. Add Sound to Keyboard Controls

**File**: [`js/controls.js`](../js/controls.js:30-39)

```javascript
setupKeyboard() {
    document.addEventListener('keydown', (e) => {
        if (!this.enabled) return;
        
        const direction = this.keyMap[e.key];
        
        if (direction) {
            this.currentDirection = direction;
            
            // Play direction change sound
            if (window.game && window.game.audio) {
                window.game.audio.playSound('directionChange');
            }
            
            e.preventDefault();
        }
    });
}
```

### 3. Add Sound to D-Pad Controls

**File**: [`js/controls.js`](../js/controls.js:50-57)

```javascript
button.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const direction = e.currentTarget.dataset.direction;
    this.handleDpadInput(direction);
    
    // Play direction change sound
    if (window.game && window.game.audio) {
        window.game.audio.playSound('directionChange');
    }
    
    // Visual feedback
    e.currentTarget.style.transform = 'scale(0.95)';
});
```

### 4. Add Sound to Swipe Gestures

**File**: [`js/controls.js`](../js/controls.js:119-131)

```javascript
// Determine swipe direction
if (Math.abs(deltaX) > Math.abs(deltaY)) {
    // Horizontal swipe
    this.currentDirection = deltaX > 0 ? 
        { x: 1, y: 0 } : { x: -1, y: 0 };
} else {
    // Vertical swipe
    this.currentDirection = deltaY > 0 ? 
        { x: 0, y: 1 } : { x: 0, y: -1 };
}

// Play direction change sound
if (window.game && window.game.audio) {
    window.game.audio.playSound('directionChange');
}

// Haptic feedback
Utils.hapticFeedback('light');
```

### 5. Add Sound to Theme Selector

**File**: [`js/main.js`](../js/main.js:228-234)

```javascript
themeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    applyTheme(theme);
    game.storage.updateSetting('theme', theme);
    
    // Play theme change sound
    game.audio.playSound('themeChange');
});
```

### 6. Add Sound to Volume Slider

**File**: [`js/main.js`](../js/main.js:186-192)

```javascript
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
```

### 7. Add Sound to Checkboxes

**File**: [`js/main.js`](../js/main.js:196-224)

```javascript
// Sound effects toggle
soundEffectsToggle.addEventListener('change', (e) => {
    game.audio.setSoundEffects(e.target.checked);
    
    // Play toggle sound (only if enabling)
    if (e.target.checked) {
        game.audio.playSound('toggleOn');
    }
});

// Background music toggle
bgMusicToggle.addEventListener('change', (e) => {
    game.audio.setMusic(e.target.checked);
    
    // Play toggle sound
    game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
});

// Particle effects toggle
particleToggle.addEventListener('change', (e) => {
    game.storage.updateSetting('particleEffects', e.target.checked);
    
    // Play toggle sound
    game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
});

// Grid lines toggle
gridToggle.addEventListener('change', (e) => {
    game.storage.updateSetting('gridLines', e.target.checked);
    
    // Play toggle sound
    game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
});
```

### 8. Add Movement Sound (Throttled)

**File**: [`js/game.js`](../js/game.js:158-159)

Add to constructor:
```javascript
this.moveCounter = 0;
```

Update in update() method:
```javascript
// Move snake
this.snake.move();

// Play movement sound (throttled - every 3rd move)
this.moveCounter++;
if (this.moveCounter % 3 === 0) {
    this.audio.playSound('move');
}
```

### 9. Add Background Music to Game Start

**File**: [`js/game.js`](../js/game.js:92-117)

```javascript
start() {
    this.gameState = 'playing';
    this.score = 0;
    this.level = 1;
    
    // ... existing code ...
    
    // Play sound
    this.audio.playSound('gameStart');
    
    // Start gameplay background music
    if (this.audio.musicEnabled) {
        this.audio.stopMusic(); // Stop menu music if playing
        setTimeout(() => {
            this.audio.playMusic('bgMusicGameplay');
        }, 800); // Wait for game start sound to finish
    }
    
    // Start game loop
    this.gameLoop(performance.now());
}
```

### 10. Add Music Management to Game Over

**File**: [`js/game.js`](../js/game.js:299-323)

```javascript
gameOver() {
    this.gameState = 'gameover';
    
    // ... existing code ...
    
    this.audio.playSound('gameOver');
    
    // Stop gameplay music, start menu music
    this.audio.stopMusic();
    if (this.audio.musicEnabled) {
        setTimeout(() => {
            this.audio.playMusic('bgMusicMenu');
        }, 2000); // Wait 2s after game over sound
    }
    
    // ... rest of code ...
}
```

---

## 🎵 Free Audio Resources

### Sound Effect Libraries
1. **Freesound.org** - https://freesound.org/
   - Search: "8-bit", "retro game", "UI click"
   - License: CC0, CC-BY

2. **OpenGameArt.org** - https://opengameart.org/
   - Search: "snake game", "arcade sounds"
   - License: CC0, CC-BY, GPL

3. **Zapsplat.com** - https://www.zapsplat.com/
   - Search: "game UI", "retro beep"
   - License: Free with attribution

4. **Mixkit.co** - https://mixkit.co/free-sound-effects/
   - Search: "game", "button", "notification"
   - License: Free for commercial use

### Music Libraries
1. **Incompetech.com** - https://incompetech.com/
   - Search: "8-bit", "chiptune", "game"
   - License: CC-BY (attribution required)

2. **Bensound.com** - https://www.bensound.com/
   - Search: "retro", "game"
   - License: Free with attribution

3. **Purple Planet Music** - https://www.purple-planet.com/
   - Search: "arcade", "game"
   - License: Free with attribution

### Web Audio Generators
1. **SFXR** - https://sfxr.me/
   - Generate retro game sounds in browser
   - Export as WAV

2. **ChipTone** - https://sfbgames.itch.io/chiptone
   - Advanced 8-bit sound generator
   - Export as WAV

3. **Bfxr** - https://www.bfxr.net/
   - Fork of SFXR with more features
   - Export as WAV

---

## 🧪 Testing Checklist

### Functional Testing
- [ ] All sounds play when triggered
- [ ] Volume control affects all sounds
- [ ] Mute button silences all audio
- [ ] Sound effects toggle works
- [ ] Background music toggle works
- [ ] Music loops seamlessly
- [ ] No audio overlap issues
- [ ] Settings persist across sessions

### Browser Testing
- [ ] Chrome (Desktop & Mobile)
- [ ] Firefox (Desktop & Mobile)
- [ ] Safari (Desktop & iOS)
- [ ] Edge (Desktop)
- [ ] Samsung Internet (Mobile)

### Performance Testing
- [ ] Page load time < 3s
- [ ] Audio load time < 2s
- [ ] No frame drops during gameplay
- [ ] Memory usage acceptable
- [ ] CPU usage acceptable

### Accessibility Testing
- [ ] Audio can be disabled
- [ ] Visual feedback for audio events
- [ ] Keyboard controls work with audio
- [ ] Screen reader compatible

---

## 📊 Success Criteria

✅ **Complete** when:
1. All 21 sound effects are implemented and working
2. Background music plays during gameplay and menu
3. All user interactions have audio feedback
4. Audio settings are functional and persistent
5. Performance impact is minimal (< 5% frame rate drop)
6. Cross-browser compatibility verified
7. Mobile devices tested and working
8. User feedback is positive

---

## 🚀 Next Steps

1. **Review this plan** with stakeholders
2. **Source audio files** from free libraries or generate custom
3. **Create assets folder** structure
4. **Implement Phase 1** - Update AudioManager
5. **Test basic playback** - Verify audio system works
6. **Iterate through phases** - Complete all integrations
7. **Test thoroughly** - All browsers and devices
8. **Deploy** - Push to production

---

**Quick Start Command**:
```bash
# Create audio directory structure
mkdir -p assets/audio/{movement,food,game-states,ui,achievements,music}

# Download sample sounds (example)
# Replace with actual sound file URLs
curl -o assets/audio/ui/button-click.mp3 [URL]
```

---

**Document Version**: 1.0  
**Last Updated**: 2026-08-02  
**Author**: Architect Mode
