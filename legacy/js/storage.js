/**
 * Snake Game - Storage Manager
 * Handles localStorage operations for high scores, settings, and achievements
 */

class StorageManager {
    constructor() {
        this.prefix = 'snakeGame_';
        this.keys = {
            highScores: `${this.prefix}highScores`,
            settings: `${this.prefix}settings`,
            achievements: `${this.prefix}achievements`,
            stats: `${this.prefix}stats`
        };
        
        // Initialize storage if needed
        this.init();
    }

    /**
     * Initialize storage with default values
     */
    init() {
        if (!this.getHighScores()) {
            this.saveHighScores([]);
        }
        if (!this.getSettings()) {
            this.saveSettings(this.getDefaultSettings());
        }
        if (!this.getAchievements()) {
            this.saveAchievements([]);
        }
        if (!this.getStats()) {
            this.saveStats(this.getDefaultStats());
        }
    }

    /**
     * Get default settings
     */
    getDefaultSettings() {
        return {
            volume: 0.7,
            soundEffects: true,
            particleEffects: true,
            gridLines: false,
            theme: 'classic',
            controlSensitivity: 5,
            difficulty: 'normal'
        };
    }

    /**
     * Get default stats
     */
    getDefaultStats() {
        return {
            gamesPlayed: 0,
            totalScore: 0,
            totalFoodEaten: 0,
            totalPlayTime: 0,
            longestSnake: 0,
            highestLevel: 0
        };
    }

    /**
     * Save high score
     */
    saveHighScore(name, score, level, difficulty) {
        const scores = this.getHighScores();
        
        // Sanitize name input
        const sanitizedName = this.sanitizeInput(name || 'Anonymous');
        
        const newScore = {
            name: sanitizedName,
            score: parseInt(score) || 0,
            level: parseInt(level) || 1,
            difficulty: difficulty || 'normal',
            date: new Date().toISOString(),
            id: Utils.generateId()
        };

        scores.push(newScore);
        scores.sort((a, b) => b.score - a.score);
        scores.splice(10); // Keep only top 10

        this.saveHighScores(scores);
        return newScore;
    }

    /**
     * Sanitize user input to prevent XSS
     */
    sanitizeInput(input) {
        if (typeof input !== 'string') return 'Anonymous';
        
        // Remove HTML tags and special characters
        return input
            .replace(/[<>]/g, '') // Remove < and >
            .replace(/[^\w\s-]/g, '') // Keep only alphanumeric, spaces, and hyphens
            .trim()
            .substring(0, 15) || 'Anonymous'; // Max 15 characters
    }

    /**
     * Get high scores
     */
    getHighScores() {
        return this.getItem(this.keys.highScores) || [];
    }

    /**
     * Save high scores array
     */
    saveHighScores(scores) {
        this.setItem(this.keys.highScores, scores);
    }

    /**
     * Check if score is a high score
     */
    isHighScore(score) {
        const scores = this.getHighScores();
        if (scores.length < 10) return true;
        return score > scores[scores.length - 1].score;
    }

    /**
     * Get high score rank
     */
    getHighScoreRank(score) {
        const scores = this.getHighScores();
        for (let i = 0; i < scores.length; i++) {
            if (score > scores[i].score) {
                return i + 1;
            }
        }
        return scores.length < 10 ? scores.length + 1 : null;
    }

    /**
     * Get settings
     */
    getSettings() {
        return this.getItem(this.keys.settings);
    }

    /**
     * Save settings
     */
    saveSettings(settings) {
        this.setItem(this.keys.settings, settings);
    }

    /**
     * Update a single setting
     */
    updateSetting(key, value) {
        const settings = this.getSettings();
        settings[key] = value;
        this.saveSettings(settings);
    }

    /**
     * Get achievements
     */
    getAchievements() {
        return this.getItem(this.keys.achievements) || [];
    }

    /**
     * Save achievements
     */
    saveAchievements(achievements) {
        this.setItem(this.keys.achievements, achievements);
    }

    /**
     * Unlock achievement
     */
    unlockAchievement(achievementId) {
        const achievements = this.getAchievements();
        if (!achievements.includes(achievementId)) {
            achievements.push(achievementId);
            this.saveAchievements(achievements);
            return true;
        }
        return false;
    }

    /**
     * Check if achievement is unlocked
     */
    isAchievementUnlocked(achievementId) {
        const achievements = this.getAchievements();
        return achievements.includes(achievementId);
    }

    /**
     * Get stats
     */
    getStats() {
        return this.getItem(this.keys.stats);
    }

    /**
     * Save stats
     */
    saveStats(stats) {
        this.setItem(this.keys.stats, stats);
    }

    /**
     * Update stats
     */
    updateStats(updates) {
        const stats = this.getStats();
        Object.assign(stats, updates);
        this.saveStats(stats);
    }

    /**
     * Increment stat
     */
    incrementStat(key, amount = 1) {
        const stats = this.getStats();
        stats[key] = (stats[key] || 0) + amount;
        this.saveStats(stats);
    }

    /**
     * Get item from localStorage
     */
    getItem(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error reading from localStorage (${key}):`, error);
            return null;
        }
    }

    /**
     * Set item in localStorage
     */
    setItem(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error writing to localStorage (${key}):`, error);
            // Handle quota exceeded error
            if (error.name === 'QuotaExceededError') {
                this.handleQuotaExceeded();
            }
            return false;
        }
    }

    /**
     * Remove item from localStorage
     */
    removeItem(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing from localStorage (${key}):`, error);
            return false;
        }
    }

    /**
     * Clear all game data
     */
    clearAll() {
        try {
            Object.values(this.keys).forEach(key => {
                localStorage.removeItem(key);
            });
            this.init(); // Reinitialize with defaults
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }

    /**
     * Handle quota exceeded error
     */
    handleQuotaExceeded() {
        console.warn('localStorage quota exceeded. Clearing old data...');
        // Keep only top 5 scores instead of 10
        const scores = this.getHighScores();
        if (scores.length > 5) {
            scores.splice(5);
            this.saveHighScores(scores);
        }
    }

    /**
     * Export data as JSON
     */
    exportData() {
        return {
            highScores: this.getHighScores(),
            settings: this.getSettings(),
            achievements: this.getAchievements(),
            stats: this.getStats(),
            exportDate: new Date().toISOString()
        };
    }

    /**
     * Import data from JSON
     */
    importData(data) {
        try {
            if (data.highScores) this.saveHighScores(data.highScores);
            if (data.settings) this.saveSettings(data.settings);
            if (data.achievements) this.saveAchievements(data.achievements);
            if (data.stats) this.saveStats(data.stats);
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    /**
     * Get storage usage info
     */
    getStorageInfo() {
        let totalSize = 0;
        const info = {};

        Object.entries(this.keys).forEach(([name, key]) => {
            const item = localStorage.getItem(key);
            const size = item ? new Blob([item]).size : 0;
            info[name] = {
                size,
                sizeKB: (size / 1024).toFixed(2)
            };
            totalSize += size;
        });

        info.total = {
            size: totalSize,
            sizeKB: (totalSize / 1024).toFixed(2)
        };

        return info;
    }

    /**
     * Check if localStorage is available
     */
    static isAvailable() {
        try {
            const test = '__localStorage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (error) {
            return false;
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
}
