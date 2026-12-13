/**
 * Snake Game - Food Class
 * Handles food generation, positioning, and rendering
 */

class Food {
    constructor(gridSize, gridWidth, gridHeight) {
        this.gridSize = gridSize;
        this.gridWidth = gridWidth;
        this.gridHeight = gridHeight;
        this.position = null;
        this.type = 'regular'; // regular, special
        this.value = 10;
        this.spawnTime = 0;
        this.spawn();
    }

    /**
     * Spawn food at a random position
     */
    spawn(avoidPositions = []) {
        let attempts = 0;
        const maxAttempts = 1000;
        let validPosition = false;

        do {
            this.position = {
                x: Utils.randomInt(0, this.gridWidth - 1),
                y: Utils.randomInt(0, this.gridHeight - 1)
            };
            validPosition = !this.isPositionOccupied(avoidPositions);
            attempts++;
        } while (!validPosition && attempts < maxAttempts);

        // Handle failure case
        if (!validPosition) {
            console.warn('Could not find valid food position after', maxAttempts, 'attempts');
            // Place food at first available position
            for (let y = 0; y < this.gridHeight; y++) {
                for (let x = 0; x < this.gridWidth; x++) {
                    const pos = { x, y };
                    if (!avoidPositions.some(p => p.x === x && p.y === y)) {
                        this.position = pos;
                        validPosition = true;
                        break;
                    }
                }
                if (validPosition) break;
            }
        }

        // Randomly make special food (10% chance)
        if (Math.random() < 0.1) {
            this.type = 'special';
            this.value = 25;
        } else {
            this.type = 'regular';
            this.value = 10;
        }

        this.spawnTime = performance.now();
    }

    /**
     * Check if position is occupied by snake
     */
    isPositionOccupied(positions) {
        return positions.some(pos =>
            pos.x === this.position.x && pos.y === this.position.y
        );
    }

    /**
     * Get food position
     */
    getPosition() {
        return this.position;
    }

    /**
     * Get food value
     */
    getValue() {
        return this.value;
    }

    /**
     * Get food type
     */
    getType() {
        return this.type;
    }

    /**
     * Render food with pulsating animation
     */
    render(ctx, currentTime) {
        if (!this.position) return;

        const x = this.position.x * this.gridSize;
        const y = this.position.y * this.gridSize;
        const size = this.gridSize - 4;
        const centerX = x + this.gridSize / 2;
        const centerY = y + this.gridSize / 2;

        // Pulsating animation
        const timeSinceSpawn = currentTime - this.spawnTime;
        const pulse = Math.sin(timeSinceSpawn * 0.005) * 0.15 + 1;
        const glowPulse = Math.sin(timeSinceSpawn * 0.003) * 0.3 + 0.7;

        ctx.save();

        // Draw glow effect
        ctx.shadowBlur = 20 * glowPulse;
        ctx.shadowColor = this.type === 'special' ? '#ffd700' : '#ff0055';

        // Create gradient based on type
        const gradient = ctx.createRadialGradient(
            centerX, centerY, 0,
            centerX, centerY, (size / 2) * pulse
        );

        if (this.type === 'special') {
            gradient.addColorStop(0, '#ffd700');
            gradient.addColorStop(0.5, '#ffed4e');
            gradient.addColorStop(1, '#ffa500');
        } else {
            gradient.addColorStop(0, '#ff0055');
            gradient.addColorStop(0.5, '#ff3377');
            gradient.addColorStop(1, '#cc0044');
        }

        // Draw food circle
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, (size / 2) * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Draw inner highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(
            centerX - size / 6,
            centerY - size / 6,
            size / 6,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Draw special food indicator (star shape)
        if (this.type === 'special') {
            this.drawStar(ctx, centerX, centerY, 5, size / 3, size / 6);
        }

        ctx.restore();
    }

    /**
     * Draw a star shape (for special food)
     */
    drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);

        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }

        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
    }

    /**
     * Check if food is at specific position
     */
    isAt(x, y) {
        return this.position && this.position.x === x && this.position.y === y;
    }

    /**
     * Reset food
     */
    reset() {
        this.position = null;
        this.type = 'regular';
        this.value = 10;
        this.spawnTime = 0;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Food;
}
