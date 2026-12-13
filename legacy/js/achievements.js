/**
 * Snake Game - Achievement System
 * Tracks and unlocks player achievements
 */

class AchievementManager {
    constructor(storage) {
        this.storage = storage;
        this.achievements = this.defineAchievements();
        this.unlockedAchievements = this.storage.getAchievements();
    }

    /**
     * Define all achievements
     */
    defineAchievements() {
        return {
            firstBlood: {
                id: 'firstBlood',
                name: 'First Blood',
                description: 'Eat your first food',
                icon: '🍎',
                condition: (stats) => stats.totalFoodEaten >= 1
            },
            centuryClub: {
                id: 'centuryClub',
                name: 'Century Club',
                description: 'Score 100 points',
                icon: '💯',
                condition: (stats) => stats.totalScore >= 100
            },
            halfThousand: {
                id: 'halfThousand',
                name: 'Half Thousand',
                description: 'Score 500 points in a single game',
                icon: '⭐',
                condition: (stats, gameState) => gameState.score >= 500
            },
            thousand: {
                id: 'thousand',
                name: 'Millennium',
                description: 'Score 1000 points in a single game',
                icon: '🌟',
                condition: (stats, gameState) => gameState.score >= 1000
            },
            speedDemon: {
                id: 'speedDemon',
                name: 'Speed Demon',
                description: 'Reach level 10',
                icon: '⚡',
                condition: (stats, gameState) => gameState.level >= 10
            },
            survivor: {
                id: 'survivor',
                name: 'Survivor',
                description: 'Play for 5 minutes',
                icon: '🛡️',
                condition: (stats) => stats.totalPlayTime >= 300000
            },
            collector: {
                id: 'collector',
                name: 'Collector',
                description: 'Collect 50 food items total',
                icon: '🎯',
                condition: (stats) => stats.totalFoodEaten >= 50
            },
            longSnake: {
                id: 'longSnake',
                name: 'Long Snake',
                description: 'Grow to 20 segments',
                icon: '🐍',
                condition: (stats, gameState) => gameState.snakeLength >= 20
            },
            giantSnake: {
                id: 'giantSnake',
                name: 'Giant Snake',
                description: 'Grow to 50 segments',
                icon: '🐉',
                condition: (stats, gameState) => gameState.snakeLength >= 50
            },
            dedicated: {
                id: 'dedicated',
                name: 'Dedicated Player',
                description: 'Play 10 games',
                icon: '🎮',
                condition: (stats) => stats.gamesPlayed >= 10
            },
            veteran: {
                id: 'veteran',
                name: 'Veteran',
                description: 'Play 50 games',
                icon: '🏆',
                condition: (stats) => stats.gamesPlayed >= 50
            },
            master: {
                id: 'master',
                name: 'Snake Master',
                description: 'Play 100 games',
                icon: '👑',
                condition: (stats) => stats.gamesPlayed >= 100
            }
        };
    }

    /**
     * Check achievements
     */
    checkAchievements(gameState) {
        const stats = this.storage.getStats();
        const newlyUnlocked = [];

        Object.values(this.achievements).forEach(achievement => {
            if (!this.isUnlocked(achievement.id)) {
                if (achievement.condition(stats, gameState)) {
                    this.unlock(achievement.id);
                    newlyUnlocked.push(achievement);
                }
            }
        });

        return newlyUnlocked;
    }

    /**
     * Unlock achievement
     */
    unlock(achievementId) {
        if (this.storage.unlockAchievement(achievementId)) {
            this.unlockedAchievements.push(achievementId);
            return true;
        }
        return false;
    }

    /**
     * Check if achievement is unlocked
     */
    isUnlocked(achievementId) {
        return this.unlockedAchievements.includes(achievementId);
    }

    /**
     * Get achievement by ID
     */
    getAchievement(achievementId) {
        return this.achievements[achievementId];
    }

    /**
     * Get all achievements
     */
    getAllAchievements() {
        return Object.values(this.achievements);
    }

    /**
     * Get unlocked achievements
     */
    getUnlockedAchievements() {
        return this.unlockedAchievements.map(id => this.achievements[id]).filter(Boolean);
    }

    /**
     * Get locked achievements
     */
    getLockedAchievements() {
        return Object.values(this.achievements).filter(
            achievement => !this.isUnlocked(achievement.id)
        );
    }

    /**
     * Get achievement progress
     */
    getProgress() {
        const total = Object.keys(this.achievements).length;
        const unlocked = this.unlockedAchievements.length;
        return {
            unlocked,
            total,
            percentage: Math.round((unlocked / total) * 100)
        };
    }

    /**
     * Show achievement notification
     */
    showNotification(achievement) {
        const notification = document.getElementById('achievementNotification');
        if (!notification) return;

        const title = document.getElementById('achievementTitle');
        const desc = document.getElementById('achievementDesc');

        if (title) title.textContent = `${achievement.icon} ${achievement.name}`;
        if (desc) desc.textContent = achievement.description;

        notification.classList.add('show');

        setTimeout(() => {
            notification.classList.remove('show');
        }, 4000);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AchievementManager;
}
