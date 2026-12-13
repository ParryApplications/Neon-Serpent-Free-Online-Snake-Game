/**
 * Snake Game - Main Game Controller
 * Handles game loop, state management, and coordination
 */

class SnakeGame {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // Game configuration
        this.gridSize = 20;
        this.gridWidth = 30;
        this.gridHeight = 30;
        
        // Game entities
        this.snake = null;
        this.food = null;
        
        // Game state
        this.score = 0;
        this.level = 1;
        this.gameSpeed = 10; // moves per second
        this.gameState = 'menu'; // menu, playing, paused, gameover
        this.difficulty = 'normal';
        
        // Timing
        this.lastUpdateTime = 0;
        this.accumulator = 0;
        this.fixedTimeStep = 1000 / this.gameSpeed;
        this.animationId = null;
        
        // Audio
        this.moveCounter = 0;
        
        // Systems
        this.storage = new StorageManager();
        this.audio = new AudioManager();
        this.controls = new InputController();
        this.particles = new ParticleSystem();
        this.achievementManager = new AchievementManager(this.storage);
        this.ui = new UIManager();
        
        this.init();
    }

    /**
     * Initialize game
     */
    async init() {
        this.setupCanvas();
        await this.audio.init();
        this.loadSettings();
        this.updateHighScoreDisplay();
    }

    /**
     * Setup canvas dimensions
     */
    setupCanvas() {
        this.canvas.width = this.gridWidth * this.gridSize;
        this.canvas.height = this.gridHeight * this.gridSize;
    }

    /**
     * Load settings from storage
     */
    loadSettings() {
        const settings = this.storage.getSettings();
        this.audio.loadSettings(settings);
        this.difficulty = settings.difficulty || 'normal';
        this.applyDifficulty();
    }

    /**
     * Apply difficulty settings
     */
    applyDifficulty() {
        const difficultySettings = {
            easy: { speed: 7, scoreMultiplier: 1 },
            normal: { speed: 10, scoreMultiplier: 1.5 },
            hard: { speed: 13, scoreMultiplier: 2 },
            expert: { speed: 16, scoreMultiplier: 2.5 }
        };

        const settings = difficultySettings[this.difficulty] || difficultySettings.normal;
        this.gameSpeed = settings.speed;
        this.scoreMultiplier = settings.scoreMultiplier;
        this.fixedTimeStep = 1000 / this.gameSpeed;
    }

    /**
     * Start new game
     */
    start() {
        this.gameState = 'playing';
        this.score = 0;
        this.level = 1;
        this.moveCounter = 0;
        
        // Create snake at center
        const startX = Math.floor(this.gridWidth / 2);
        const startY = Math.floor(this.gridHeight / 2);
        
        this.snake = new Snake(this.gridSize, startX, startY);
        this.food = new Food(this.gridSize, this.gridWidth, this.gridHeight);
        
        // Reset timing
        this.lastUpdateTime = performance.now();
        this.accumulator = 0;
        
        // Update UI
        this.updateScore();
        this.updateLevel();
        
        // Play sound
        this.audio.playSound('gameStart');
        
        // Start gameplay background music after game start sound
        if (this.audio.musicEnabled) {
            setTimeout(() => {
                this.audio.playMusic('bgMusicGameplay');
            }, 800);
        }
        
        // Start game loop
        this.gameLoop(performance.now());
    }

    /**
     * Main game loop
     */
    gameLoop(timestamp) {
        if (this.gameState !== 'playing') {
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
            this.animationId = null;
            return;
        }

        const deltaTime = timestamp - this.lastUpdateTime;
        this.lastUpdateTime = timestamp;
        this.accumulator += deltaTime;

        // Fixed time step updates for consistent gameplay
        while (this.accumulator >= this.fixedTimeStep) {
            this.update();
            this.accumulator -= this.fixedTimeStep;
        }

        // Render at 60 FPS
        this.render(timestamp);

        // Continue loop
        this.animationId = requestAnimationFrame((t) => this.gameLoop(t));
    }

    /**
     * Update game logic
     */
    update() {
        // Get player input
        const direction = this.controls.getDirection();
        if (direction) {
            this.snake.changeDirection(direction);
        }

        // Move snake
        this.snake.move();

        // Play movement sound (throttled - every 3rd move)
        this.moveCounter++;
        if (this.moveCounter % 3 === 0) {
            this.audio.playSound('move');
        }

        // Check collisions
        if (this.checkWallCollision() || this.snake.checkSelfCollision()) {
            this.gameOver();
            return;
        }

        // Check food collection
        const head = this.snake.getHead();
        if (this.food.isAt(head.x, head.y)) {
            this.collectFood();
        }
    }

    /**
     * Render game
     */
    render(timestamp) {
        // Clear canvas
        this.ctx.fillStyle = '#0a0a1a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid (optional)
        if (this.storage.getSettings().gridLines) {
            this.drawGrid();
        }

        // Render food
        this.food.render(this.ctx, timestamp);

        // Render snake
        this.snake.render(this.ctx);

        // Render particles
        if (this.storage.getSettings().particleEffects) {
            const deltaTime = timestamp - this.lastUpdateTime;
            this.particles.update(deltaTime);
            this.particles.render(this.ctx);
        }
    }

    /**
     * Draw grid lines
     */
    drawGrid() {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        this.ctx.lineWidth = 1;

        for (let x = 0; x <= this.gridWidth; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * this.gridSize, 0);
            this.ctx.lineTo(x * this.gridSize, this.canvas.height);
            this.ctx.stroke();
        }

        for (let y = 0; y <= this.gridHeight; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * this.gridSize);
            this.ctx.lineTo(this.canvas.width, y * this.gridSize);
            this.ctx.stroke();
        }
    }

    /**
     * Check wall collision
     */
    checkWallCollision() {
        const head = this.snake.getHead();
        return head.x < 0 || head.x >= this.gridWidth ||
               head.y < 0 || head.y >= this.gridHeight;
    }

    /**
     * Collect food
     */
    collectFood() {
        this.snake.grow();
        
        const foodValue = this.food.getValue();
        const points = Math.floor(foodValue * this.scoreMultiplier);
        this.score += points;
        
        // Play sound
        const soundName = this.food.getType() === 'special' ? 'eatSpecial' : 'eatFood';
        this.audio.playSound(soundName);
        
        // Emit particles
        const head = this.snake.getHead();
        const x = head.x * this.gridSize + this.gridSize / 2;
        const y = head.y * this.gridSize + this.gridSize / 2;
        this.particles.emitFoodCollection(x, y, this.food.getType() === 'special');
        
        // Spawn new food
        this.food.spawn(this.snake.getSegments());
        
        // Update UI
        this.updateScore();
        
        // Check achievements
        const newAchievements = this.achievementManager.checkAchievements(this.getState());
        newAchievements.forEach(achievement => {
            this.achievementManager.showNotification(achievement);
            this.audio.playSound('achievement');
        });
        
        // Check level up
        if (this.score >= this.level * 100) {
            this.levelUp();
        }
        
        // Haptic feedback
        Utils.hapticFeedback('medium');
    }

    /**
     * Level up
     */
    levelUp() {
        this.level++;
        this.audio.playSound('levelUp');
        this.updateLevel();
        
        // Emit level up particles
        const head = this.snake.getHead();
        const x = head.x * this.gridSize + this.gridSize / 2;
        const y = head.y * this.gridSize + this.gridSize / 2;
        this.particles.emitLevelUp(x, y);
        
        // Increase speed slightly
        this.gameSpeed = Math.min(this.gameSpeed + 0.5, 20);
        this.fixedTimeStep = 1000 / this.gameSpeed;
        
        // Update speed display
        this.updateSpeedDisplay();
    }

    /**
     * Game over
     */
    gameOver() {
        this.gameState = 'gameover';
        
        // Emit collision particles
        const head = this.snake.getHead();
        const x = head.x * this.gridSize + this.gridSize / 2;
        const y = head.y * this.gridSize + this.gridSize / 2;
        this.particles.emitCollision(x, y);
        
        this.audio.playSound('gameOver');
        
        // Stop gameplay music, start menu music after delay
        this.audio.stopMusic();
        if (this.audio.musicEnabled) {
            setTimeout(() => {
                this.audio.playMusic('bgMusicMenu');
            }, 2000); // Wait 2s after game over sound
        }
        
        // Save stats
        this.storage.incrementStat('gamesPlayed');
        this.storage.incrementStat('totalScore', this.score);
        this.storage.incrementStat('totalFoodEaten', this.snake.getLength() - 3);
        
        // Check high score
        const isHighScore = this.storage.isHighScore(this.score);
        
        // Show game over screen
        this.showGameOver(isHighScore);
        
        // Haptic feedback
        Utils.hapticFeedback('heavy');
    }

    /**
     * Pause game
     */
    pause() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            this.audio.playSound('pause');
            this.audio.pauseMusic();
            this.showPauseScreen();
        }
    }

    /**
     * Resume game
     */
    resume() {
        if (this.gameState === 'paused') {
            this.gameState = 'playing';
            this.audio.playSound('resume');
            this.audio.resumeMusic();
            this.hidePauseScreen();
            this.lastUpdateTime = performance.now();
            this.gameLoop(performance.now());
        }
    }

    /**
     * Toggle pause
     */
    togglePause() {
        if (this.gameState === 'playing') {
            this.pause();
        } else if (this.gameState === 'paused') {
            this.resume();
        }
    }

    /**
     * Restart game
     */
    restart() {
        this.hideAllOverlays();
        this.moveCounter = 0;
        this.start();
    }

    /**
     * Update score display
     */
    updateScore() {
        const scoreElement = document.getElementById('currentScore');
        if (scoreElement) {
            scoreElement.textContent = Utils.formatNumber(this.score);
            scoreElement.classList.add('score-increase');
            setTimeout(() => scoreElement.classList.remove('score-increase'), 300);
        }
    }

    /**
     * Update level display
     */
    updateLevel() {
        const levelElement = document.getElementById('currentLevel');
        if (levelElement) {
            levelElement.textContent = this.level;
        }
    }

    /**
     * Update speed display
     */
    updateSpeedDisplay() {
        this.ui.updateSpeed(this.gameSpeed);
    }

    /**
     * Update high score display
     */
    updateHighScoreDisplay() {
        const scores = this.storage.getHighScores();
        const highScore = scores.length > 0 ? scores[0].score : 0;
        
        const highScoreElement = document.getElementById('displayHighScore');
        if (highScoreElement) {
            highScoreElement.textContent = Utils.formatNumber(highScore);
        }
    }

    /**
     * Show pause screen
     */
    showPauseScreen() {
        const pauseScreen = document.getElementById('pauseScreen');
        if (pauseScreen) {
            document.getElementById('pauseScore').textContent = Utils.formatNumber(this.score);
            document.getElementById('pauseLevel').textContent = this.level;
            pauseScreen.classList.add('active');
        }
    }

    /**
     * Hide pause screen
     */
    hidePauseScreen() {
        const pauseScreen = document.getElementById('pauseScreen');
        if (pauseScreen) {
            pauseScreen.classList.remove('active');
        }
    }

    /**
     * Show game over screen
     */
    showGameOver(isHighScore) {
        const gameOverScreen = document.getElementById('gameOverScreen');
        if (!gameOverScreen) return;

        document.getElementById('finalScore').textContent = Utils.formatNumber(this.score);
        document.getElementById('finalLevel').textContent = this.level;
        
        const scores = this.storage.getHighScores();
        const highScore = scores.length > 0 ? scores[0].score : 0;
        document.getElementById('highScore').textContent = Utils.formatNumber(highScore);

        // Show high score input if applicable
        const newHighScoreDiv = document.getElementById('newHighScore');
        if (isHighScore && newHighScoreDiv) {
            newHighScoreDiv.style.display = 'block';
            this.audio.playSound('highScore');
        } else if (newHighScoreDiv) {
            newHighScoreDiv.style.display = 'none';
        }

        gameOverScreen.classList.add('active');
    }

    /**
     * Hide all overlays
     */
    hideAllOverlays() {
        document.querySelectorAll('.overlay').forEach(overlay => {
            overlay.classList.remove('active');
        });
    }

    /**
     * Set difficulty
     */
    setDifficulty(difficulty) {
        this.difficulty = difficulty;
        this.storage.updateSetting('difficulty', difficulty);
        this.applyDifficulty();
    }

    /**
     * Get current state
     */
    getState() {
        return {
            score: this.score,
            level: this.level,
            gameState: this.gameState,
            snakeLength: this.snake ? this.snake.getLength() : 0
        };
    }

    /**
     * Cleanup
     */
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.audio.destroy();
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SnakeGame;
}
