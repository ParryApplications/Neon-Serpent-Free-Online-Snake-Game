/**
 * Snake Game - UI Manager
 * Handles all UI updates and display management
 */

class UIManager {
    constructor() {
        this.elements = this.cacheElements();
    }

    /**
     * Cache all DOM elements for better performance
     */
    cacheElements() {
        return {
            // Score displays
            currentScore: document.getElementById('currentScore'),
            displayHighScore: document.getElementById('displayHighScore'),
            finalScore: document.getElementById('finalScore'),
            highScore: document.getElementById('highScore'),
            pauseScore: document.getElementById('pauseScore'),
            
            // Level displays
            currentLevel: document.getElementById('currentLevel'),
            finalLevel: document.getElementById('finalLevel'),
            pauseLevel: document.getElementById('pauseLevel'),
            
            // Speed display
            currentSpeed: document.getElementById('currentSpeed'),
            
            // Overlays
            startScreen: document.getElementById('startScreen'),
            pauseScreen: document.getElementById('pauseScreen'),
            gameOverScreen: document.getElementById('gameOverScreen'),
            
            // Modals
            settingsModal: document.getElementById('settingsModal'),
            helpModal: document.getElementById('helpModal'),
            
            // Other
            newHighScore: document.getElementById('newHighScore'),
            playerName: document.getElementById('playerName'),
            leaderboardList: document.getElementById('leaderboardList'),
            achievementsList: document.getElementById('achievementsList'),
            mobileControls: document.getElementById('mobileControls')
        };
    }

    /**
     * Update score display with animation
     */
    updateScore(score) {
        if (this.elements.currentScore) {
            this.elements.currentScore.textContent = Utils.formatNumber(score);
            
            // Trigger animation
            this.elements.currentScore.classList.remove('score-increase');
            void this.elements.currentScore.offsetWidth; // Force reflow
            this.elements.currentScore.classList.add('score-increase');
            
            setTimeout(() => {
                if (this.elements.currentScore) {
                    this.elements.currentScore.classList.remove('score-increase');
                }
            }, 300);
        }
    }

    /**
     * Update level display
     */
    updateLevel(level) {
        if (this.elements.currentLevel) {
            this.elements.currentLevel.textContent = level;
        }
    }

    /**
     * Update speed display
     */
    updateSpeed(gameSpeed) {
        if (this.elements.currentSpeed) {
            const speedMultiplier = (gameSpeed / 10).toFixed(1);
            this.elements.currentSpeed.textContent = `${speedMultiplier}x`;
        }
    }

    /**
     * Update high score display
     */
    updateHighScore(highScore) {
        if (this.elements.displayHighScore) {
            this.elements.displayHighScore.textContent = Utils.formatNumber(highScore);
        }
    }

    /**
     * Show overlay
     */
    showOverlay(overlayId) {
        const overlay = document.getElementById(overlayId);
        if (overlay) {
            overlay.classList.add('active');
        }
    }

    /**
     * Hide overlay
     */
    hideOverlay(overlayId) {
        const overlay = document.getElementById(overlayId);
        if (overlay) {
            overlay.classList.remove('active');
        }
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
     * Show modal
     */
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }

    /**
     * Hide modal
     */
    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }

    /**
     * Show pause screen
     */
    showPauseScreen(score, level) {
        if (this.elements.pauseScore) {
            this.elements.pauseScore.textContent = Utils.formatNumber(score);
        }
        if (this.elements.pauseLevel) {
            this.elements.pauseLevel.textContent = level;
        }
        this.showOverlay('pauseScreen');
    }

    /**
     * Hide pause screen
     */
    hidePauseScreen() {
        this.hideOverlay('pauseScreen');
    }

    /**
     * Show game over screen
     */
    showGameOverScreen(score, level, highScore, isNewHighScore) {
        if (this.elements.finalScore) {
            this.elements.finalScore.textContent = Utils.formatNumber(score);
        }
        if (this.elements.finalLevel) {
            this.elements.finalLevel.textContent = level;
        }
        if (this.elements.highScore) {
            this.elements.highScore.textContent = Utils.formatNumber(highScore);
        }

        // Show/hide high score input
        if (this.elements.newHighScore) {
            this.elements.newHighScore.style.display = isNewHighScore ? 'block' : 'none';
        }

        this.showOverlay('gameOverScreen');
    }

    /**
     * Show mobile controls
     */
    showMobileControls() {
        if (this.elements.mobileControls && Utils.isMobile()) {
            this.elements.mobileControls.style.display = 'flex';
        }
    }

    /**
     * Hide mobile controls
     */
    hideMobileControls() {
        if (this.elements.mobileControls) {
            this.elements.mobileControls.style.display = 'none';
        }
    }

    /**
     * Update leaderboard display
     */
    updateLeaderboard(scores) {
        if (!this.elements.leaderboardList) return;

        if (scores.length === 0) {
            this.elements.leaderboardList.innerHTML = '<p class="text-muted text-center">No high scores yet. Be the first!</p>';
            return;
        }

        this.elements.leaderboardList.innerHTML = scores.map((score, index) => `
            <div class="leaderboard-item">
                <span class="leaderboard-rank">${index + 1}.</span>
                <span class="leaderboard-name">${this.escapeHtml(score.name)}</span>
                <span class="leaderboard-score">${Utils.formatNumber(score.score)}</span>
            </div>
        `).join('');
    }

    /**
     * Update achievements display
     */
    updateAchievements(achievements) {
        if (!this.elements.achievementsList) return;

        if (achievements.length === 0) {
            this.elements.achievementsList.innerHTML = '<p class="text-muted text-center">No achievements yet!</p>';
            return;
        }

        // Show only the 5 most recent achievements
        const recentAchievements = achievements.slice(-5).reverse();
        
        this.elements.achievementsList.innerHTML = recentAchievements.map(achievement => `
            <div class="achievement-item">
                <span class="achievement-icon">${achievement.icon}</span>
                <div class="achievement-info">
                    <strong>${achievement.name}</strong>
                    <p>${achievement.description}</p>
                </div>
            </div>
        `).join('');
    }

    /**
     * Show notification toast
     */
    showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: var(--tertiary-bg);
            border: 2px solid var(--accent-color);
            border-radius: var(--radius-md);
            color: var(--text-primary);
            z-index: 3000;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, duration);
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Update sound button icon
     */
    updateSoundButton(isMuted) {
        const soundBtn = document.getElementById('soundBtn');
        if (soundBtn) {
            const icon = soundBtn.querySelector('.icon');
            if (icon) {
                icon.textContent = isMuted ? '🔇' : '🔊';
            }
        }
    }

    /**
     * Apply theme to body
     */
    applyTheme(theme) {
        document.body.className = `theme-${theme}`;
    }

    /**
     * Show loading indicator
     */
    showLoading() {
        const loader = document.createElement('div');
        loader.id = 'loader';
        loader.className = 'loader';
        loader.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(loader);
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        const loader = document.getElementById('loader');
        if (loader) {
            document.body.removeChild(loader);
        }
    }

    /**
     * Get player name from input
     */
    getPlayerName() {
        if (this.elements.playerName) {
            return this.elements.playerName.value.trim();
        }
        return '';
    }

    /**
     * Clear player name input
     */
    clearPlayerName() {
        if (this.elements.playerName) {
            this.elements.playerName.value = '';
        }
    }

    /**
     * Refresh cached elements (call if DOM changes)
     */
    refresh() {
        this.elements = this.cacheElements();
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIManager;
}
