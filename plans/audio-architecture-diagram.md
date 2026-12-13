# Snake Game - Audio System Architecture

## System Overview Diagram

```mermaid
graph TB
    subgraph User Interactions
        A[Button Clicks]
        B[Keyboard Input]
        C[Touch/Swipe]
        D[Settings Changes]
        E[Game Events]
    end
    
    subgraph Audio Manager
        F[AudioManager Class]
        G[Sound Definitions]
        H[Volume Control]
        I[Mute/Unmute]
        J[Music Control]
    end
    
    subgraph Audio Assets
        K[Sound Effects]
        L[Background Music]
        M[UI Sounds]
    end
    
    subgraph Browser APIs
        N[Web Audio API]
        O[HTML5 Audio]
        P[Audio Context]
    end
    
    A --> F
    B --> F
    C --> F
    D --> F
    E --> F
    
    F --> G
    F --> H
    F --> I
    F --> J
    
    G --> K
    G --> L
    G --> M
    
    F --> N
    F --> O
    N --> P
    
    K --> O
    L --> O
    M --> O
```

## Audio Flow Sequence

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Game
    participant AudioManager
    participant Browser
    
    User->>UI: Click Start Button
    UI->>Game: game.start()
    Game->>AudioManager: playSound('gameStart')
    AudioManager->>Browser: audio.play()
    Browser-->>User: 🔊 Game Start Sound
    
    Game->>AudioManager: playMusic('bgMusicGameplay')
    AudioManager->>Browser: music.play() + loop
    Browser-->>User: 🎵 Background Music
    
    User->>UI: Press Arrow Key
    UI->>Game: controls.getDirection()
    Game->>AudioManager: playSound('directionChange')
    AudioManager->>Browser: audio.play()
    Browser-->>User: 🔊 Direction Sound
    
    Game->>Game: Snake eats food
    Game->>AudioManager: playSound('eatFood')
    AudioManager->>Browser: audio.play()
    Browser-->>User: 🔊 Eat Sound
    
    User->>UI: Click Mute Button
    UI->>AudioManager: toggleMute()
    AudioManager->>Browser: pauseAll()
    Browser-->>User: 🔇 Silence
```

## Component Interaction Map

```mermaid
graph LR
    subgraph Controls Layer
        A1[Keyboard Handler]
        A2[Touch Handler]
        A3[Swipe Handler]
        A4[D-Pad Handler]
    end
    
    subgraph Game Layer
        B1[Game Loop]
        B2[Collision Detection]
        B3[Food Collection]
        B4[Level Manager]
    end
    
    subgraph UI Layer
        C1[Button Events]
        C2[Modal Events]
        C3[Settings Events]
        C4[Theme Events]
    end
    
    subgraph Audio System
        D1[AudioManager]
        D2[Sound Pool]
        D3[Music Player]
        D4[Volume Mixer]
    end
    
    A1 --> D1
    A2 --> D1
    A3 --> D1
    A4 --> D1
    
    B1 --> D1
    B2 --> D1
    B3 --> D1
    B4 --> D1
    
    C1 --> D1
    C2 --> D1
    C3 --> D1
    C4 --> D1
    
    D1 --> D2
    D1 --> D3
    D1 --> D4
```

## Sound Event Mapping

```mermaid
graph TD
    subgraph Game Events
        E1[Game Start] --> S1[gameStart.mp3]
        E2[Food Eaten] --> S2[eatFood.mp3]
        E3[Special Food] --> S3[eatSpecial.mp3]
        E4[Level Up] --> S4[levelUp.mp3]
        E5[Collision] --> S5[collision.mp3]
        E6[Game Over] --> S6[gameOver.mp3]
        E7[High Score] --> S7[highScore.mp3]
        E8[Achievement] --> S8[achievement.mp3]
    end
    
    subgraph UI Events
        U1[Button Click] --> S9[buttonClick.mp3]
        U2[Menu Open] --> S10[menuOpen.mp3]
        U3[Menu Close] --> S11[menuClose.mp3]
        U4[Toggle On] --> S12[toggleOn.mp3]
        U5[Toggle Off] --> S13[toggleOff.mp3]
        U6[Theme Change] --> S14[themeChange.mp3]
        U7[Slider Move] --> S15[sliderMove.mp3]
    end
    
    subgraph Control Events
        C1[Direction Change] --> S16[directionChange.mp3]
        C2[Snake Move] --> S17[move.mp3]
        C3[Pause] --> S18[pause.mp3]
        C4[Resume] --> S19[resume.mp3]
    end
    
    subgraph Music
        M1[Gameplay] --> S20[bgMusicGameplay.mp3]
        M2[Menu] --> S21[bgMusicMenu.mp3]
    end
```

## Audio State Machine

```mermaid
stateDiagram-v2
    [*] --> Uninitialized
    Uninitialized --> Initialized: init()
    
    Initialized --> Menu: showMenu()
    Menu --> Playing: startGame()
    Playing --> Paused: pause()
    Paused --> Playing: resume()
    Playing --> GameOver: collision()
    GameOver --> Menu: mainMenu()
    
    state Playing {
        [*] --> Moving
        Moving --> Eating: foodCollision()
        Eating --> Moving: continue
        Moving --> LevelingUp: scoreThreshold()
        LevelingUp --> Moving: continue
    }
    
    state Menu {
        [*] --> Idle
        Idle --> SettingsOpen: openSettings()
        SettingsOpen --> Idle: closeSettings()
    }
    
    note right of Menu
        Music: bgMusicMenu
        Sounds: UI clicks
    end note
    
    note right of Playing
        Music: bgMusicGameplay
        Sounds: Movement, eating
    end note
    
    note right of Paused
        Music: Paused
        Sounds: None
    end note
```

## Audio Loading Strategy

```mermaid
graph TB
    A[Page Load] --> B{Audio System Init}
    B --> C[Create AudioManager]
    C --> D[Define Sound Map]
    D --> E{Preload Strategy}
    
    E --> F[Critical Sounds]
    E --> G[Deferred Sounds]
    
    F --> H[buttonClick]
    F --> I[eatFood]
    F --> J[gameStart]
    
    G --> K[achievement]
    G --> L[powerUp]
    G --> M[bgMusic]
    
    H --> N[Load Immediately]
    I --> N
    J --> N
    
    K --> O[Load After 2s]
    L --> O
    M --> O
    
    N --> P{All Critical Loaded?}
    P -->|Yes| Q[Enable Audio]
    P -->|No| R[Show Loading]
    
    O --> S[Background Loading]
    
    Q --> T[Ready to Play]
    S --> T
```

## Volume Control Architecture

```mermaid
graph LR
    A[Master Volume] --> B[Volume Mixer]
    
    B --> C[SFX Channel]
    B --> D[Music Channel]
    
    C --> E[UI Sounds]
    C --> F[Game Sounds]
    C --> G[Movement Sounds]
    
    D --> H[Menu Music]
    D --> I[Gameplay Music]
    
    E --> J[Base Volume × Master]
    F --> J
    G --> J
    H --> J
    I --> J
    
    J --> K[Browser Audio Output]
```

## Error Handling Flow

```mermaid
graph TD
    A[Play Sound Request] --> B{Audio Initialized?}
    B -->|No| C[Log Warning]
    B -->|Yes| D{Sound Exists?}
    
    D -->|No| E[Log Error]
    D -->|Yes| F{Muted?}
    
    F -->|Yes| G[Skip Playback]
    F -->|No| H{SFX Enabled?}
    
    H -->|No| I[Skip Playback]
    H -->|Yes| J[Play Sound]
    
    J --> K{Playback Success?}
    K -->|No| L[Catch Error]
    K -->|Yes| M[Sound Playing]
    
    L --> N[Graceful Degradation]
    
    C --> O[Continue Without Audio]
    E --> O
    G --> O
    I --> O
    N --> O
```

## Browser Compatibility Layer

```mermaid
graph TB
    A[Audio Request] --> B{Browser Check}
    
    B --> C{Web Audio API?}
    C -->|Yes| D[Use AudioContext]
    C -->|No| E{HTML5 Audio?}
    
    E -->|Yes| F[Use Audio Element]
    E -->|No| G[Fallback: Silent Mode]
    
    D --> H{Format Support?}
    F --> H
    
    H --> I{MP3 Supported?}
    I -->|Yes| J[Load MP3]
    I -->|No| K{OGG Supported?}
    
    K -->|Yes| L[Load OGG]
    K -->|No| M{WAV Supported?}
    
    M -->|Yes| N[Load WAV]
    M -->|No| G
    
    J --> O[Play Audio]
    L --> O
    N --> O
```

## Performance Optimization Strategy

```mermaid
graph LR
    A[Audio Assets] --> B[Optimization Pipeline]
    
    B --> C[Compression]
    B --> D[Format Conversion]
    B --> E[Audio Sprites]
    
    C --> F[64kbps for SFX]
    C --> G[128kbps for Music]
    
    D --> H[MP3 Primary]
    D --> I[OGG Fallback]
    
    E --> J[Combine Short Sounds]
    
    F --> K[Optimized Assets]
    G --> K
    H --> K
    I --> K
    J --> K
    
    K --> L[CDN Delivery]
    L --> M[Browser Cache]
    M --> N[Fast Playback]
```

## Integration Points Summary

### 1. Controls Integration
- **File**: [`js/controls.js`](../js/controls.js)
- **Events**: Keyboard, Touch, Swipe, D-Pad
- **Sounds**: `directionChange`

### 2. Game Logic Integration
- **File**: [`js/game.js`](../js/game.js)
- **Events**: Start, Pause, Resume, GameOver, LevelUp, FoodEaten
- **Sounds**: `gameStart`, `pause`, `resume`, `gameOver`, `levelUp`, `eatFood`, `eatSpecial`, `move`

### 3. UI Integration
- **File**: [`js/main.js`](../js/main.js)
- **Events**: Button clicks, Modal open/close, Settings changes
- **Sounds**: `buttonClick`, `menuOpen`, `menuClose`, `toggleOn`, `toggleOff`, `themeChange`, `sliderMove`

### 4. Achievement Integration
- **File**: [`js/achievements.js`](../js/achievements.js)
- **Events**: Achievement unlocked
- **Sounds**: `achievement`

---

**Document Version**: 1.0  
**Last Updated**: 2026-08-02  
**Author**: Architect Mode
