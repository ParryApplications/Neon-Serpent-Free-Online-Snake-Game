/**
 * Snake Game - Constants
 * Centralized configuration values
 */

const GAME_CONSTANTS = {
    // Grid Configuration
    GRID_SIZE: 20,
    GRID_WIDTH: 30,
    GRID_HEIGHT: 30,
    
    // Game Speed (moves per second)
    SPEED: {
        EASY: 7,
        NORMAL: 10,
        HARD: 13,
        EXPERT: 16,
        MAX: 20,
        INCREMENT: 0.5
    },
    
    // Score Multipliers
    SCORE_MULTIPLIER: {
        EASY: 1,
        NORMAL: 1.5,
        HARD: 2,
        EXPERT: 2.5
    },
    
    // Food Values
    FOOD: {
        REGULAR_VALUE: 10,
        SPECIAL_VALUE: 25,
        SPECIAL_CHANCE: 0.1, // 10% chance
        SPAWN_MAX_ATTEMPTS: 1000
    },
    
    // Snake Configuration
    SNAKE: {
        INITIAL_LENGTH: 3,
        INITIAL_DIRECTION: { x: 1, y: 0 }
    },
    
    // Level Configuration
    LEVEL: {
        POINTS_PER_LEVEL: 100,
        STARTING_LEVEL: 1
    },
    
    // UI Configuration
    UI: {
        SCORE_ANIMATION_DURATION: 300, // milliseconds
        ACHIEVEMENT_DISPLAY_DURATION: 4000, // milliseconds
        MAX_PLAYER_NAME_LENGTH: 15,
        MAX_HIGH_SCORES: 10
    },
    
    // Controls Configuration
    CONTROLS: {
        MIN_SWIPE_DISTANCE: 50, // pixels
        DEFAULT_SENSITIVITY: 5
    },
    
    // Audio Configuration
    AUDIO: {
        DEFAULT_VOLUME: 0.7,
        MUSIC_VOLUME: 0.3
    },
    
    // Particle Configuration
    PARTICLES: {
        MAX_PARTICLES: 500,
        FOOD_COLLECTION_COUNT: 12,
        SPECIAL_FOOD_COUNT: 20,
        COLLISION_COUNT: 30,
        LEVEL_UP_COUNT: 40,
        DECAY_RATE: 0.02,
        GRAVITY: 0.2
    },
    
    // Canvas Configuration
    CANVAS: {
        BACKGROUND_COLOR: '#0a0a1a',
        GRID_LINE_COLOR: 'rgba(255, 255, 255, 0.05)',
        GRID_LINE_WIDTH: 1
    },
    
    // Snake Colors
    COLORS: {
        SNAKE_HEAD_START: '#00ff88',
        SNAKE_HEAD_END: '#00cc6a',
        SNAKE_BODY_START: '#00cc6a',
        SNAKE_BODY_END: '#009955',
        SNAKE_GLOW: '#00ff88',
        FOOD_REGULAR: '#ff0055',
        FOOD_SPECIAL: '#ffd700',
        ACCENT: '#00ff88',
        DANGER: '#ff0055',
        WARNING: '#ffd700'
    },
    
    // Game States
    GAME_STATES: {
        MENU: 'menu',
        PLAYING: 'playing',
        PAUSED: 'paused',
        GAME_OVER: 'gameover'
    },
    
    // Difficulty Levels
    DIFFICULTIES: ['easy', 'normal', 'hard', 'expert'],
    
    // Storage Keys
    STORAGE_PREFIX: 'snakeGame_',
    
    // Performance
    TARGET_FPS: 60,
    FIXED_TIME_STEP_DIVISOR: 1000
};

// Freeze the object to prevent modifications
Object.freeze(GAME_CONSTANTS);
Object.freeze(GAME_CONSTANTS.SPEED);
Object.freeze(GAME_CONSTANTS.SCORE_MULTIPLIER);
Object.freeze(GAME_CONSTANTS.FOOD);
Object.freeze(GAME_CONSTANTS.SNAKE);
Object.freeze(GAME_CONSTANTS.LEVEL);
Object.freeze(GAME_CONSTANTS.UI);
Object.freeze(GAME_CONSTANTS.CONTROLS);
Object.freeze(GAME_CONSTANTS.AUDIO);
Object.freeze(GAME_CONSTANTS.PARTICLES);
Object.freeze(GAME_CONSTANTS.CANVAS);
Object.freeze(GAME_CONSTANTS.COLORS);
Object.freeze(GAME_CONSTANTS.GAME_STATES);

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GAME_CONSTANTS;
}
