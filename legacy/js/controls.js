/**
 * Snake Game - Input Controller
 * Handles keyboard, touch, and swipe controls
 */

class InputController {
    constructor() {
        this.currentDirection = null;
        this.lastDirection = null;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.minSwipeDistance = 50;
        this.enabled = true;
        this.keyMap = {
            'ArrowUp': { x: 0, y: -1 },
            'ArrowDown': { x: 0, y: 1 },
            'ArrowLeft': { x: -1, y: 0 },
            'ArrowRight': { x: 1, y: 0 }
        };
        
        this.setupKeyboard();
        this.setupTouch();
        this.setupSwipe();
    }

    /**
     * Setup keyboard controls
     */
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

    /**
     * Setup touch controls (D-pad buttons)
     */
    setupTouch() {
        const dpadButtons = document.querySelectorAll('.dpad-btn[data-direction]');
        
        dpadButtons.forEach(button => {
            // Touch events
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

            button.addEventListener('touchend', (e) => {
                e.preventDefault();
                e.currentTarget.style.transform = '';
            });

            // Mouse events (for desktop testing)
            button.addEventListener('mousedown', (e) => {
                const direction = e.currentTarget.dataset.direction;
                this.handleDpadInput(direction);
                
                // Play direction change sound
                if (window.game && window.game.audio) {
                    window.game.audio.playSound('directionChange');
                }
            });
        });
    }

    /**
     * Handle D-pad button input
     */
    handleDpadInput(direction) {
        const directionMap = {
            'up': { x: 0, y: -1 },
            'down': { x: 0, y: 1 },
            'left': { x: -1, y: 0 },
            'right': { x: 1, y: 0 }
        };

        if (directionMap[direction]) {
            this.currentDirection = directionMap[direction];
            
            // Haptic feedback
            Utils.hapticFeedback('light');
        }
    }

    /**
     * Setup swipe gesture detection
     */
    setupSwipe() {
        const gameCanvas = document.getElementById('gameCanvas');
        
        if (!gameCanvas) return;

        gameCanvas.addEventListener('touchstart', (e) => {
            this.touchStartX = e.touches[0].clientX;
            this.touchStartY = e.touches[0].clientY;
        }, { passive: true });

        gameCanvas.addEventListener('touchend', (e) => {
            if (!e.changedTouches[0]) return;

            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;

            const deltaX = touchEndX - this.touchStartX;
            const deltaY = touchEndY - this.touchStartY;

            // Check if swipe distance is sufficient
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            if (distance < this.minSwipeDistance) return;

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
        }, { passive: true });
    }

    /**
     * Get current direction and clear it
     */
    getDirection() {
        if (!this.enabled) return null;
        
        const direction = this.currentDirection;
        
        if (direction) {
            this.lastDirection = direction;
            this.currentDirection = null;
        }
        
        return direction;
    }

    /**
     * Get last direction (without clearing)
     */
    getLastDirection() {
        return this.lastDirection;
    }

    /**
     * Check if there's a pending direction
     */
    hasPendingDirection() {
        return this.currentDirection !== null;
    }

    /**
     * Clear current direction
     */
    clearDirection() {
        this.currentDirection = null;
    }

    /**
     * Reset controller
     */
    reset() {
        this.currentDirection = null;
        this.lastDirection = null;
    }

    /**
     * Disable controls
     */
    disable() {
        this.enabled = false;
        this.currentDirection = null;
    }

    /**
     * Enable controls
     */
    enable() {
        this.enabled = true;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InputController;
}
