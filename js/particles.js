/**
 * Snake Game - Particle System
 * Creates visual effects for food collection and collisions
 */

class Particle {
    constructor(x, y, color, velocity, life = 1.0) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = velocity;
        this.life = life;
        this.maxLife = life;
        this.decay = 0.02;
        this.size = Utils.randomFloat(2, 5);
        this.alpha = 1.0;
    }

    /**
     * Update particle
     */
    update(deltaTime) {
        // Update position
        this.x += this.velocity.x * deltaTime * 0.1;
        this.y += this.velocity.y * deltaTime * 0.1;

        // Apply gravity
        this.velocity.y += 0.2;

        // Decay life
        this.life -= this.decay;
        this.alpha = this.life / this.maxLife;

        return this.life > 0;
    }

    /**
     * Render particle
     */
    render(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.maxParticles = 500;
    }

    /**
     * Emit particles from a position
     */
    emit(x, y, count, color, spread = 1) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + Utils.randomFloat(-0.2, 0.2);
            const speed = Utils.randomFloat(2, 5) * spread;
            
            const velocity = {
                x: Math.cos(angle) * speed,
                y: Math.sin(angle) * speed
            };

            const particle = new Particle(x, y, color, velocity);
            this.particles.push(particle);
        }

        // Limit total particles
        if (this.particles.length > this.maxParticles) {
            this.particles.splice(0, this.particles.length - this.maxParticles);
        }
    }

    /**
     * Emit food collection particles
     */
    emitFoodCollection(x, y, isSpecial = false) {
        const color = isSpecial ? '#ffd700' : '#ff0055';
        const count = isSpecial ? 20 : 12;
        this.emit(x, y, count, color, 1.5);
    }

    /**
     * Emit collision particles
     */
    emitCollision(x, y) {
        this.emit(x, y, 30, '#ff0055', 2);
    }

    /**
     * Emit level up particles
     */
    emitLevelUp(x, y) {
        this.emit(x, y, 40, '#00ff88', 2.5);
    }

    /**
     * Update all particles
     */
    update(deltaTime) {
        this.particles = this.particles.filter(particle => particle.update(deltaTime));
    }

    /**
     * Render all particles
     */
    render(ctx) {
        this.particles.forEach(particle => particle.render(ctx));
    }

    /**
     * Clear all particles
     */
    clear() {
        this.particles = [];
    }

    /**
     * Get particle count
     */
    getCount() {
        return this.particles.length;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticleSystem;
}
