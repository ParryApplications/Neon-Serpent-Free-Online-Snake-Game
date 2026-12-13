# Snake Game - Audio Implementation Plan

## Executive Summary

The Snake Game currently has an audio system infrastructure in place ([`js/audio.js`](../js/audio.js)) but lacks actual audio files and comprehensive sound effect coverage across all user interactions. This plan outlines a complete audio implementation strategy to add immersive, snake-themed sound effects and background music throughout the application.

---

## Current State Analysis

### ✅ What's Already Implemented

1. **Audio Manager Class** ([`js/audio.js`](../js/audio.js:6-490))
   - Complete audio management system with volume control
   - Sound effect and background music support
   - Mute/unmute functionality
   - Audio context for Web Audio API
   - Placeholder audio system (no actual audio files)

2. **Sound Definitions** ([`js/audio.js`](../js/audio.js:20-51))
   - Pre-defined sound events:
     - `move`, `eatFood`, `eatSpecial`
     - `powerUp`, `powerUpEnd`
     - `gameStart`, `levelUp`, `collision`, `gameOver`, `highScore`
     - `buttonClick`, `menuOpen`, `menuClose`, `pause`, `resume`
     - `achievement`, `bgMusic`

3. **Existing Sound Triggers** (from code analysis)
   - Start button click
   - Difficulty selection buttons
   - Resume/Restart/Quit buttons
   - Settings and Help modal open/close
   - Game state changes (start, pause, resume, game over)
   - Food collection (regular and special)
   - Level up events
   - Achievement unlocks
   - High score celebration

### ❌ What's Missing

1. **No Actual Audio Files**
   - All sound definitions have `url: null`
   - Currently using placeholder console logs

2. **Missing Sound Effects for:**
   - Mobile D-pad button presses ([`js/controls.js`](../js/controls.js:45-69))
   - Swipe gestures ([`js/controls.js`](../js/controls.js:94-132))
   - Keyboard arrow key presses
   - Theme selector changes ([`js/main.js`](../js/main.js:228-234))
   - Volume slider adjustments ([`js/main.js`](../js/main.js:186-192))
   - Checkbox toggles in settings ([`js/main.js`](../js/main.js:196-224))
   - Snake movement sounds (currently defined but not triggered)
   - Collision impact variations

3. **No Background Music**
   - Background music toggle exists but no music file
   - No ambient game music during gameplay

---

## Sound Effect Design Strategy

### 🎵 Snake-Themed Audio Palette

All sounds should evoke the classic snake game aesthetic while feeling modern and satisfying.

#### **1. Movement & Navigation Sounds**

| Sound | Description | Usage | Characteristics |
|-------|-------------|-------|-----------------|
| `move` | Subtle slither/tick | Every snake movement | Very quiet (0.1-0.2 volume), short (50-100ms), organic |
| `directionChange` | Quick whoosh | Direction input (keyboard/swipe/dpad) | Crisp, responsive (30-50ms) |
| `buttonClick` | UI click | All button interactions | Clean, satisfying click |
| `buttonHover` | Subtle highlight | Button hover (desktop) | Very soft, 20ms |

#### **2. Food & Collection Sounds**

| Sound | Description | Usage | Characteristics |
|-------|-------------|-------|-----------------|
| `eatFood` | Chomp/bite | Regular food collection | Satisfying crunch, 150-200ms |
| `eatSpecial` | Power-up chime | Special food collection | Brighter, more musical, 250ms |
| `foodSpawn` | Soft pop | New food appears | Gentle, 100ms |

#### **3. Game State Sounds**

| Sound | Description | Usage | Characteristics |
|-------|-------------|-------|-----------------|
| `gameStart` | Rising tone | Game begins | Energetic, 500-800ms |
| `levelUp` | Victory fanfare | Level increase | Celebratory, 800-1200ms |
| `pause` | Descending tone | Game paused | Calming, 300ms |
| `resume` | Ascending tone | Game resumed | Energizing, 300ms |
| `collision` | Impact crash | Wall/self collision | Sharp, dramatic, 400ms |
| `gameOver` | Defeat sound | Game ends | Descending, somber, 1000-1500ms |
| `highScore` | Celebration | New high score | Triumphant, 2000ms |

#### **4. UI & Menu Sounds**

| Sound | Description | Usage | Characteristics |
|-------|-------------|-------|-----------------|
| `menuOpen` | Slide in | Modal opens | Smooth, 200ms |
| `menuClose` | Slide out | Modal closes | Smooth, 200ms |
| `toggleOn` | Switch on | Checkbox enabled | Positive click, 100ms |
| `toggleOff` | Switch off | Checkbox disabled | Neutral click, 100ms |
| `sliderMove` | Subtle tick | Volume slider drag | Very quiet, 30ms |
| `themeChange` | Transition whoosh | Theme selection | Smooth, 300ms |

#### **5. Achievement & Power-up Sounds**

| Sound | Description | Usage | Characteristics |
|-------|-------------|-------|-----------------|
| `achievement` | Unlock chime | Achievement earned | Rewarding, 1000ms |
| `powerUp` | Power-up activate | Power-up collected | Energetic, 500ms |
| `powerUpEnd` | Power-up expire | Power-up ends | Gentle fade, 300ms |

#### **6. Background Music**

| Track | Description | Usage | Characteristics |
|-------|-------------|-------|-----------------|
| `bgMusic` | Retro game loop | During gameplay | 8-bit style, loopable, 120-140 BPM |
| `menuMusic` | Ambient menu | Menu screens | Calmer, atmospheric |

---

## Implementation Architecture

### Phase 1: Audio File Preparation

```mermaid
graph TD
    A[Audio Requirements] --> B[Source/Generate Audio Files]
    B --> C[Format Conversion]
    C --> D[Optimization]
    D --> E[Multiple Format Support]
    
    E --> F[MP3 - Broad compatibility]
    E --> G[OGG - Firefox/Chrome]
    E --> H[WebM - Modern browsers]
    
    F --> I[Audio Assets Folder]
    G --> I
    H --> I
```

**Audio File Structure:**
```
assets/
└── audio/
    ├── movement/
    │   ├── move.mp3
    │   ├── move.ogg
    │   ├── direction-change.mp3
    │   └── direction-change.ogg
    ├── food/
    │   ├── eat-food.mp3
    │   ├── eat-food.ogg
    │   ├── eat-special.mp3
    │   └── eat-special.ogg
    ├── game-states/
    │   ├── game-start.mp3
    │   ├── level-up.mp3
    │   ├── collision.mp3
    │   ├── game-over.mp3
    │   └── high-score.mp3
    ├── ui/
    │   ├── button-click.mp3
    │   ├── menu-open.mp3
    │   ├── menu-close.mp3
    │   ├── toggle-on.mp3
    │   ├── toggle-off.mp3
    │   └── theme-change.mp3
    ├── achievements/
    │   ├── achievement.mp3
    │   ├── power-up.mp3
    │   └── power-up-end.mp3
    └── music/
        ├── bg-music-gameplay.mp3
        ├── bg-music-gameplay.ogg
        ├── bg-music-menu.mp3
        └── bg-music-menu.ogg
```

### Phase 2: AudioManager Enhancement

**Update [`js/audio.js`](../js/audio.js:20-51) sound definitions:**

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

### Phase 3: Code Integration Points

#### **A. Mobile D-Pad Controls** ([`js/controls.js`](../js/controls.js:45-69))

**Current Code:**
```javascript
button.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const direction = e.currentTarget.dataset.direction;
    this.handleDpadInput(direction);
    
    // Visual feedback
    e.currentTarget.style.transform = 'scale(0.95)';
});
```

**Enhanced Code:**
```javascript
button.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const direction = e.currentTarget.dataset.direction;
    this.handleDpadInput(direction);
    
    // ADD: Play direction change sound
    if (window.game && window.game.audio) {
        window.game.audio.playSound('directionChange');
    }
    
    // Visual feedback
    e.currentTarget.style.transform = 'scale(0.95)';
});
```

#### **B. Swipe Gestures** ([`js/controls.js`](../js/controls.js:119-127))

**Add sound after direction determination:**
```javascript
// Determine swipe direction
if (Math.abs(deltaX) > Math.abs(deltaY)) {
    this.currentDirection = deltaX > 0 ? 
        { x: 1, y: 0 } : { x: -1, y: 0 };
} else {
    this.currentDirection = deltaY > 0 ? 
        { x: 0, y: 1 } : { x: 0, y: -1 };
}

// ADD: Play direction change sound
if (window.game && window.game.audio) {
    window.game.audio.playSound('directionChange');
}

// Haptic feedback
Utils.hapticFeedback('light');
```

#### **C. Keyboard Controls** ([`js/controls.js`](../js/controls.js:30-39))

**Enhanced keyboard handler:**
```javascript
document.addEventListener('keydown', (e) => {
    if (!this.enabled) return;
    
    const direction = this.keyMap[e.key];
    
    if (direction) {
        this.currentDirection = direction;
        
        // ADD: Play direction change sound
        if (window.game && window.game.audio) {
            window.game.audio.playSound('directionChange');
        }
        
        e.preventDefault();
    }
});
```

#### **D. Theme Selector** ([`js/main.js`](../js/main.js:228-234))

**Enhanced theme change:**
```javascript
themeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    applyTheme(theme);
    game.storage.updateSetting('theme', theme);
    
    // ADD: Play theme change sound
    game.audio.playSound('themeChange');
});
```

#### **E. Volume Slider** ([`js/main.js`](../js/main.js:186-192))

**Add throttled slider sound:**
```javascript
if (volumeSlider && volumeValue) {
    let lastSoundTime = 0;
    const soundThrottle = 100; // Play sound max every 100ms
    
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        game.audio.setVolume(volume);
        volumeValue.textContent = `${e.target.value}%`;
        
        // ADD: Throttled slider sound
        const now = Date.now();
        if (now - lastSoundTime > soundThrottle) {
            game.audio.playSound('sliderMove');
            lastSoundTime = now;
        }
    });
}
```

#### **F. Checkbox Toggles** ([`js/main.js`](../js/main.js:196-224))

**Enhanced toggles:**
```javascript
// Sound effects toggle
soundEffectsToggle.addEventListener('change', (e) => {
    game.audio.setSoundEffects(e.target.checked);
    
    // ADD: Play toggle sound (only if enabling)
    if (e.target.checked) {
        game.audio.playSound('toggleOn');
    }
});

// Background music toggle
bgMusicToggle.addEventListener('change', (e) => {
    game.audio.setMusic(e.target.checked);
    
    // ADD: Play toggle sound
    game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
});

// Particle effects toggle
particleToggle.addEventListener('change', (e) => {
    game.storage.updateSetting('particleEffects', e.target.checked);
    
    // ADD: Play toggle sound
    game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
});

// Grid lines toggle
gridToggle.addEventListener('change', (e) => {
    game.storage.updateSetting('gridLines', e.target.checked);
    
    // ADD: Play toggle sound
    game.audio.playSound(e.target.checked ? 'toggleOn' : 'toggleOff');
});
```

#### **G. Snake Movement Sound** ([`js/game.js`](../js/game.js:158-159))

**Add periodic movement sound:**
```javascript
// Move snake
this.snake.move();

// ADD: Play movement sound (throttled - every 3rd move)
if (!this.moveCounter) this.moveCounter = 0;
this.moveCounter++;
if (this.moveCounter % 3 === 0) {
    this.audio.playSound('move');
}
```

#### **H. Background Music Management** ([`js/game.js`](../js/game.js:92-117))

**Enhanced game start:**
```javascript
start() {
    this.gameState = 'playing';
    this.score = 0;
    this.level = 1;
    
    // ... existing code ...
    
    // Play sound
    this.audio.playSound('gameStart');
    
    // ADD: Start gameplay background music
    if (this.audio.musicEnabled) {
        this.audio.stopMusic(); // Stop menu music if playing
        this.audio.playMusic('bgMusicGameplay');
    }
    
    // Start game loop
    this.gameLoop(performance.now());
}
```

**Enhanced game over:**
```javascript
gameOver() {
    this.gameState = 'gameover';
    
    // ... existing code ...
    
    this.audio.playSound('gameOver');
    
    // ADD: Stop gameplay music, start menu music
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

## Audio File Sourcing Strategy

### Option 1: Free Sound Libraries (Recommended for MVP)

**Resources:**
- **Freesound.org** - Community sound library (CC licenses)
- **OpenGameArt.org** - Game-specific sounds
- **Zapsplat.com** - Free sound effects (attribution required)
- **Mixkit.co** - Free sound effects and music

**Search Terms:**
- "8-bit beep", "retro game click", "pixel sound"
- "chomp", "bite", "eat sound"
- "game over 8-bit", "level up chime"
- "UI click", "button press"
- "chiptune loop", "8-bit music"

### Option 2: Generate with Web Audio API

For simple sounds (clicks, beeps), use the existing [`playTone()`](../js/audio.js:446-469) method:

```javascript
// Example: Generate button click
generateButtonClick() {
    this.playTone(800, 50, 'square'); // 800Hz, 50ms, square wave
}

// Example: Generate eat food sound
generateEatSound() {
    this.playTone(440, 100, 'sine');
    setTimeout(() => this.playTone(550, 100, 'sine'), 50);
}
```

### Option 3: AI Sound Generation Tools

- **ElevenLabs** - AI sound effects
- **Soundraw.io** - AI music generation
- **Mubert** - AI background music

### Option 4: Commission Custom Sounds

For professional quality, hire a sound designer on:
- Fiverr
- Upwork
- SoundBetter

---

## Performance Optimization

### 1. Audio File Optimization

**Target Specifications:**
- **Format**: MP3 (primary), OGG (fallback)
- **Bit Rate**: 128 kbps for music, 64 kbps for SFX
- **Sample Rate**: 44.1 kHz
- **Channels**: Mono for SFX, Stereo for music
- **File Size**: < 50KB per SFX, < 500KB per music track

**Tools:**
- Audacity (free, open-source)
- FFmpeg (command-line conversion)
- Online Audio Converter

### 2. Lazy Loading Strategy

```javascript
// Load critical sounds immediately
const criticalSounds = ['buttonClick', 'eatFood', 'gameStart'];

// Load other sounds on first interaction
const deferredSounds = ['achievement', 'powerUp', 'bgMusic'];

async preloadSounds() {
    // Load critical sounds first
    await this.loadSoundGroup(criticalSounds);
    
    // Load deferred sounds after a delay
    setTimeout(() => {
        this.loadSoundGroup(deferredSounds);
    }, 2000);
}
```

### 3. Audio Sprite Technique

Combine multiple short sounds into one file to reduce HTTP requests:

```javascript
// Audio sprite definition
this.audioSprite = {
    file: 'assets/audio/sprite.mp3',
    sounds: {
        buttonClick: { start: 0, duration: 0.1 },
        toggleOn: { start: 0.1, duration: 0.1 },
        toggleOff: { start: 0.2, duration: 0.1 },
        // ... more sounds
    }
};
```

### 4. Browser Compatibility

**Fallback Strategy:**
```javascript
loadSound(name, definition) {
    const formats = ['.mp3', '.ogg', '.wav'];
    const basePath = definition.url.replace(/\.[^/.]+$/, '');
    
    for (const format of formats) {
        const audio = new Audio();
        const canPlay = audio.canPlayType(`audio/${format.slice(1)}`);
        
        if (canPlay) {
            return this.loadAudioFile(basePath + format, definition);
        }
    }
}
```

---

## Testing Strategy

### 1. Browser Compatibility Testing

**Test Matrix:**
| Browser | Version | Desktop | Mobile | Status |
|---------|---------|---------|--------|--------|
| Chrome | Latest | ✓ | ✓ | - |
| Firefox | Latest | ✓ | ✓ | - |
| Safari | Latest | ✓ | ✓ | - |
| Edge | Latest | ✓ | - | - |
| Samsung Internet | Latest | - | ✓ | - |

### 2. Audio Quality Testing

**Checklist:**
- [ ] No audio clipping or distortion
- [ ] Appropriate volume levels (no sounds too loud/quiet)
- [ ] Smooth transitions between sounds
- [ ] No audio lag or delay
- [ ] Background music loops seamlessly
- [ ] Sounds don't overlap inappropriately

### 3. Performance Testing

**Metrics:**
- [ ] Page load time increase < 500ms
- [ ] Memory usage increase < 10MB
- [ ] No frame rate drops during audio playback
- [ ] Audio loads within 2 seconds on 3G connection

### 4. User Experience Testing

**Scenarios:**
- [ ] Rapid button clicking doesn't cause audio chaos
- [ ] Mute/unmute works instantly
- [ ] Volume changes apply immediately
- [ ] Audio persists across page navigation
- [ ] Settings are saved and restored correctly

---

## Implementation Phases

### Phase 1: Foundation (Week 1)
- [x] Analyze current implementation
- [ ] Source/generate basic sound effects (10 core sounds)
- [ ] Update AudioManager with file URLs
- [ ] Test basic sound playback

### Phase 2: Core Integration (Week 1-2)
- [ ] Add sounds to all button clicks
- [ ] Add sounds to game state changes
- [ ] Add sounds to food collection
- [ ] Test on desktop browsers

### Phase 3: Enhanced Interactions (Week 2)
- [ ] Add sounds to mobile controls (D-pad, swipe)
- [ ] Add sounds to keyboard controls
- [ ] Add sounds to settings interactions
- [ ] Add movement sounds (throttled)

### Phase 4: Music & Polish (Week 2-3)
- [ ] Add background music tracks
- [ ] Implement music state management
- [ ] Add audio fade in/out effects
- [ ] Optimize audio files

### Phase 5: Testing & Optimization (Week 3)
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Performance optimization
- [ ] User feedback collection

### Phase 6: Documentation (Week 3)
- [ ] Update README with audio credits
- [ ] Document audio settings
- [ ] Create audio troubleshooting guide

---

## File Modifications Required

### Files to Modify:

1. **[`js/audio.js`](../js/audio.js)** - Update sound definitions with URLs
2. **[`js/controls.js`](../js/controls.js)** - Add sounds to D-pad, swipe, keyboard
3. **[`js/main.js`](../js/main.js)** - Add sounds to settings interactions
4. **[`js/game.js`](../js/game.js)** - Add movement sounds, music management
5. **[`index.html`](../index.html)** - Potentially add audio preload links

### New Files to Create:

1. **`assets/audio/`** - Directory structure for all audio files
2. **`docs/audio-credits.md`** - Attribution for sound sources
3. **`docs/audio-troubleshooting.md`** - User guide for audio issues

---

## Accessibility Considerations

### 1. User Controls
- ✓ Master volume control (already implemented)
- ✓ Separate SFX and music toggles (already implemented)
- ✓ Mute button (already implemented)
- [ ] Add "Reduce sound effects" option for users sensitive to audio

### 2. Visual Feedback
- [ ] Add visual indicator when sound plays (for hearing-impaired users)
- [ ] Ensure all audio cues have visual equivalents

### 3. Autoplay Compliance
- [ ] Respect browser autoplay policies
- [ ] Require user interaction before playing audio
- [ ] Show clear audio permission prompts

---

## Success Metrics

### Quantitative Metrics:
- **Audio Coverage**: 100% of interactive elements have sound feedback
- **Performance**: < 5% impact on frame rate
- **Load Time**: < 1 second for all audio assets
- **File Size**: Total audio assets < 2MB

### Qualitative Metrics:
- **User Satisfaction**: Positive feedback on audio experience
- **Immersion**: Audio enhances gameplay feel
- **Polish**: Professional, cohesive sound design
- **Accessibility**: Audio doesn't hinder any user group

---

## Risk Mitigation

### Risk 1: Browser Autoplay Restrictions
**Mitigation**: Require user interaction (button click) before initializing audio

### Risk 2: Large File Sizes
**Mitigation**: Aggressive compression, lazy loading, audio sprites

### Risk 3: Audio Licensing Issues
**Mitigation**: Use only CC0/public domain sounds or generate custom sounds

### Risk 4: Performance Impact
**Mitigation**: Throttle frequent sounds, use Web Audio API for simple tones

### Risk 5: Cross-browser Compatibility
**Mitigation**: Multiple format support (MP3, OGG), graceful degradation

---

## Next Steps

1. **Approve this plan** - Review and provide feedback
2. **Source audio files** - Begin collecting/generating sound effects
3. **Create audio assets folder** - Set up directory structure
4. **Implement Phase 1** - Update AudioManager with file URLs
5. **Test basic playback** - Verify audio system works with real files
6. **Iterate through phases** - Complete implementation systematically

---

## Appendix: Sound Effect Specifications

### Detailed Sound Requirements

#### Button Click
- **Duration**: 50-80ms
- **Frequency**: 800-1200Hz
- **Type**: Short, crisp click
- **Reference**: iOS keyboard tap

#### Direction Change
- **Duration**: 30-50ms
- **Frequency**: 600-800Hz
- **Type**: Quick whoosh/swipe
- **Reference**: Swipe sound in mobile apps

#### Eat Food
- **Duration**: 150-200ms
- **Frequency**: 400-600Hz
- **Type**: Chomp/bite sound
- **Reference**: Pac-Man eating pellets

#### Eat Special
- **Duration**: 250-300ms
- **Frequency**: 800-1200Hz (rising)
- **Type**: Power-up chime
- **Reference**: Mario coin sound

#### Level Up
- **Duration**: 800-1200ms
- **Frequency**: Ascending scale
- **Type**: Victory fanfare
- **Reference**: Zelda item get sound

#### Game Over
- **Duration**: 1000-1500ms
- **Frequency**: Descending scale
- **Type**: Defeat sound
- **Reference**: Classic arcade game over

#### Background Music
- **Tempo**: 120-140 BPM
- **Style**: 8-bit chiptune
- **Mood**: Energetic, retro
- **Reference**: Tetris theme, Snake Nokia theme

---

**Document Version**: 1.0  
**Last Updated**: 2026-08-02  
**Author**: Architect Mode  
**Status**: Ready for Review
