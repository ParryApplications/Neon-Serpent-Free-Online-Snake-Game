/**
 * Snake Game - Snake Class
 * Handles snake movement, growth, and rendering
 */

class Snake {
    constructor(gridSize, startX, startY) {
        this.gridSize = gridSize;
        this.segments = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY },
            { x: startX - 2, y: startY }
        ];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.growing = false;
        this.speed = 1;
    }

    /**
     * Move the snake
     */
    move() {
        // Update direction (prevents 180-degree turns mid-move)
        this.direction = { ...this.nextDirection };

        // Calculate new head position
        const head = { ...this.segments[0] };
        head.x += this.direction.x * this.speed;
        head.y += this.direction.y * this.speed;

        // Add new head
        this.segments.unshift(head);

        // Remove tail (unless growing)
        if (!this.growing) {
            this.segments.pop();
        } else {
            this.growing = false;
        }
    }

    /**
     * Grow the snake by one segment
     */
    grow() {
        this.growing = true;
    }

    /**
     * Change snake direction
     */
    changeDirection(newDirection) {
        // Prevent 180-degree turns
        const oppositeX = this.direction.x !== 0 && newDirection.x === -this.direction.x;
        const oppositeY = this.direction.y !== 0 && newDirection.y === -this.direction.y;
        
        if (!oppositeX && !oppositeY) {
            this.nextDirection = newDirection;
            return true;
        }
        return false;
    }

    /**
     * Check if snake collides with itself
     */
    checkSelfCollision() {
        const head = this.segments[0];
        return this.segments.slice(1).some(segment =>
            segment.x === head.x && segment.y === head.y
        );
    }

    /**
     * Get head position
     */
    getHead() {
        return this.segments[0];
    }

    /**
     * Get all segments
     */
    getSegments() {
        return this.segments;
    }

    /**
     * Get snake length
     */
    getLength() {
        return this.segments.length;
    }

    /**
     * Render the snake with gradient effects and glow
     */
    render(ctx) {
        this.segments.forEach((segment, index) => {
            const isHead = index === 0;
            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            const size = this.gridSize - 2;

            // Draw glow effect
            ctx.save();
            ctx.shadowBlur = 15;
            ctx.shadowColor = isHead ? '#00ff88' : '#00cc6a';

            // Create gradient
            const gradient = ctx.createLinearGradient(x, y, x + size, y + size);
            if (isHead) {
                gradient.addColorStop(0, '#00ff88');
                gradient.addColorStop(1, '#00cc6a');
            } else {
                gradient.addColorStop(0, '#00cc6a');
                gradient.addColorStop(1, '#009955');
            }

            // Draw segment
            ctx.fillStyle = gradient;
            ctx.fillRect(x + 1, y + 1, size, size);

            // Draw eyes on head
            if (isHead) {
                ctx.fillStyle = '#ffffff';
                const eyeSize = 3;
                const eyeOffset = 5;
                
                if (this.direction.x === 1) { // Right
                    ctx.fillRect(x + size - eyeOffset, y + eyeOffset, eyeSize, eyeSize);
                    ctx.fillRect(x + size - eyeOffset, y + size - eyeOffset - eyeSize, eyeSize, eyeSize);
                } else if (this.direction.x === -1) { // Left
                    ctx.fillRect(x + eyeOffset, y + eyeOffset, eyeSize, eyeSize);
                    ctx.fillRect(x + eyeOffset, y + size - eyeOffset - eyeSize, eyeSize, eyeSize);
                } else if (this.direction.y === 1) { // Down
                    ctx.fillRect(x + eyeOffset, y + size - eyeOffset, eyeSize, eyeSize);
                    ctx.fillRect(x + size - eyeOffset - eyeSize, y + size - eyeOffset, eyeSize, eyeSize);
                } else if (this.direction.y === -1) { // Up
                    ctx.fillRect(x + eyeOffset, y + eyeOffset, eyeSize, eyeSize);
                    ctx.fillRect(x + size - eyeOffset - eyeSize, y + eyeOffset, eyeSize, eyeSize);
                }
            }

            ctx.restore();
        });
    }

    /**
     * Reset snake to initial state
     */
    reset(startX, startY) {
        this.segments = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY },
            { x: startX - 2, y: startY }
        ];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.growing = false;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Snake;
}
