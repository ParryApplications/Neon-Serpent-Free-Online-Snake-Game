/**
 * Snake Game - Leaderboard Manager
 * Manages high scores and leaderboard display
 */

class LeaderboardManager {
    constructor(storage) {
        this.storage = storage;
    }

    /**
     * Add a new score to the leaderboard
     */
    addScore(name, score, level, difficulty) {
        return this.storage.saveHighScore(name, score, level, difficulty);
    }

    /**
     * Get top scores
     */
    getTopScores(limit = 10) {
        const scores = this.storage.getHighScores();
        return scores.slice(0, limit);
    }

    /**
     * Get scores by difficulty
     */
    getScoresByDifficulty(difficulty, limit = 10) {
        const scores = this.storage.getHighScores();
        return scores
            .filter(score => score.difficulty === difficulty)
            .slice(0, limit);
    }

    /**
     * Check if score qualifies for leaderboard
     */
    isHighScore(score) {
        return this.storage.isHighScore(score);
    }

    /**
     * Get rank for a score
     */
    getRank(score) {
        return this.storage.getHighScoreRank(score);
    }

    /**
     * Render leaderboard to DOM
     */
    render(containerId = 'leaderboardList') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const scores = this.getTopScores();

        if (scores.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No high scores yet. Be the first!</p>';
            return;
        }

        container.innerHTML = scores.map((score, index) => {
            const rank = index + 1;
            const medal = this.getMedal(rank);
            const date = new Date(score.date).toLocaleDateString();
            
            return `
                <div class="leaderboard-item" data-rank="${rank}">
                    <span class="leaderboard-rank">${medal || rank + '.'}</span>
                    <div class="leaderboard-info">
                        <span class="leaderboard-name">${this.escapeHtml(score.name)}</span>
                        <span class="leaderboard-meta">
                            Level ${score.level} • ${score.difficulty} • ${date}
                        </span>
                    </div>
                    <span class="leaderboard-score">${Utils.formatNumber(score.score)}</span>
                </div>
            `;
        }).join('');
    }

    /**
     * Get medal emoji for top 3
     */
    getMedal(rank) {
        const medals = {
            1: '🥇',
            2: '🥈',
            3: '🥉'
        };
        return medals[rank] || null;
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
     * Get player's best score
     */
    getPlayerBestScore(playerName) {
        const scores = this.storage.getHighScores();
        const playerScores = scores.filter(score => 
            score.name.toLowerCase() === playerName.toLowerCase()
        );
        return playerScores.length > 0 ? playerScores[0] : null;
    }

    /**
     * Get statistics
     */
    getStatistics() {
        const scores = this.storage.getHighScores();
        
        if (scores.length === 0) {
            return {
                totalGames: 0,
                averageScore: 0,
                highestScore: 0,
                highestLevel: 0
            };
        }

        const totalScore = scores.reduce((sum, score) => sum + score.score, 0);
        const highestScore = Math.max(...scores.map(s => s.score));
        const highestLevel = Math.max(...scores.map(s => s.level));

        return {
            totalGames: scores.length,
            averageScore: Math.round(totalScore / scores.length),
            highestScore,
            highestLevel
        };
    }

    /**
     * Clear all scores
     */
    clearAll() {
        this.storage.saveHighScores([]);
    }

    /**
     * Export leaderboard data
     */
    export() {
        return {
            scores: this.storage.getHighScores(),
            exportDate: new Date().toISOString()
        };
    }

    /**
     * Import leaderboard data
     */
    import(data) {
        if (data && data.scores) {
            this.storage.saveHighScores(data.scores);
            return true;
        }
        return false;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LeaderboardManager;
}
