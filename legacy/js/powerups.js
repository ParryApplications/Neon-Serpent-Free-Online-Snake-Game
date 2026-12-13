/**
 * Snake Game - Power-ups System
 * Handles power-up generation, effects, and rendering
 */

class PowerUp {
    constructor(gridSize, gridWidth, gridHeight, type) {
        this.gridSize = gridSize;
        this.gridWidth = gridWidth;
        this.gridHeight = gridHeight;
        this.type = type;
        this.position = null;
        this.duration = 5000; // 5 seconds
        this.spawnTime = 0;
        this.active = false;
    }

    /**
     * Spawn power-up at random position
     */
    spawn(avoidPositions = []) {
        let attempts = 0;
        const maxAttempts = 100;

        do {
            this.position = {
                x: Utils.randomInt(0, this.gridWidth - 1),
                y: Utils.randomInt(0, this.gridHeight - 1)
            };
            attempts++;
        } while (this.isPositionOccupied(avoidPositions) && attempts < maxAttempts);

        this.spawnTime = performance.now();
        this.active = true;
    }

    /**
     * Check if position is occupied
     */
    isPositionOccupied(positions) {
        return positions.some(pos =>
            pos.x === this.position.x && pos.y === this.position.y
        );
    }

    /**
     * Check if power-up has expired
     */
    hasExpired(currentTime) {
        return currentTime - this.spawnTime > this.duration;
    }

    /**
     * Check if power-up is at specific position
     */
    isAt(x, y) {
        return this.active && this.position && 
               this.position.x === x && this.position.y === y;
    }

    /**
     * Deactivate power-up
     */
    deactivate() {
        this.active = false;
        this.position = null;
    }

    /**
     * Render power-up with animation
     */
    render(ctx, currentTime) {
        if (!this.active || !this.position) return;

        const x = this.position.x * this.gridSize;
        const y = this.position.y * this.gridSize;
        const size = this.gridSize - 4;
        const centerX = x + this.gridSize / 2;
        const centerY = y + this.gridSize / 2;

        // Pulsating animation
        const timeSinceSpawn = currentTime - this.spawnTime;
        const pulse = Math.sin(timeSinceSpawn * 0.008) * 0.2 + 1;
        const rotation = (timeSinceSpawn * 0.002) % (Math.PI * 2);

        ctx.save();

        // Draw glow effect
        ctx.shadowBlur = 25;
        ctx.shadowColor = this.getColor();

        // Rotate
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);
        ctx.translate(-centerX, -centerY);

        // Draw power-up shape based on type
        this.drawShape(ctx, centerX, centerY, size * pulse);

        ctx.restore();

        // Draw icon/emoji
        ctx.save();
        ctx.font = `${this.gridSize * 0.6}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(this.getIcon(), centerX, centerY);
        ctx.restore();
    }

    /**
     * Get power-up color
     */
    getColor() {
        const colors = {
            speedBoost: '#00ffff',
            shield: '#ffaa00',
            scoreMultiplier: '#ff00ff',
            slowMotion: '#00ff00'
        };
        return colors[this.type] || '#ffffff';
    }

    /**
     * Get power-up icon
     */
    getIcon() {
        const icons = {
            speedBoost: '⚡',
            shield: '🛡️',
            scoreMultiplier: '✨',
            slowMotion: '🐌'
        };
        return icons[this.type] || '?';
    }

    /**
     * Draw power-up shape
     */
    drawShape(ctx, centerX, centerY, size) {
        const gradient = ctx.createRadialGradient(
            centerX, centerY, 0,
            centerX, centerY, size / 2
        );
        gradient.addColorStop(0, this.getColor());
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

class PowerUpManager {
    constructor(gridSize, gridWidth, gridHeight) {
        this.gridSize = gridSize;
        this.gridWidth = gridWidth;
        this.gridHeight = gridHeight;
        this.powerUps = [];
        this.activePowerUp = null;
        this.spawnChance = 0.05; // 5% chance per food collection
        this.types = ['speedBoost', 'shield', 'scoreMultiplier', 'slowMotion'];
    }

    /**
     * Try to spawn a power-up
     */
    trySpawn(avoidPositions = []) {
        if (Math.random() < this.spawnChance && this.powerUps.length === 0) {
            const type = Utils.randomElement(this.types);
            const powerUp = new PowerUp(this.gridSize, this.gridWidth, this.gridHeight, type);
            powerUp.spawn(avoidPositions);
            this.powerUps.push(powerUp);
            return powerUp;
        }
        return null;
    }

    /**
     * Update power-ups (remove expired ones)
     */
    update(currentTime, avoidPositions = []) {
        this.powerUps = this.powerUps.filter(powerUp => {
            if (powerUp.hasExpired(currentTime)) {
                powerUp.deactivate();
                return false;
            }
            return true;
        });
    }

    /**
     * Check if any power-up is at position
     */
    checkCollection(x, y) {
        for (let i = 0; i < this.powerUps.length; i++) {
            if (this.powerUps[i].isAt(x, y)) {
                const powerUp = this.powerUps[i];
                this.powerUps.splice(i, 1);
                return powerUp;
            }
        }
        return null;
    }

    /**
     * Render all power-ups
     */
    render(ctx, currentTime) {
        this.powerUps.forEach(powerUp => {
            powerUp.render(ctx, currentTime);
        });
    }

    /**
     * Clear all power-ups
     */
    clear() {
        this.powerUps = [];
        this.activePowerUp = null;
    }

    /**
     * Get active power-ups count
     */
    getCount() {
        return this.powerUps.length;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PowerUp, PowerUpManager };
}
