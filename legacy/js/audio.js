/**
 * Snake Game - Audio Manager
 * Handles all audio playback including sound effects and background music
 */

class AudioManager {
    constructor() {
        this.sounds = {};
        this.music = null;
        this.masterVolume = 0.7;
        this.isMuted = false;
        this.soundEffectsEnabled = true;
        this.musicEnabled = false;
        this.initialized = false;
        
        // Audio context for better control (optional)
        this.audioContext = null;
        
        // Sound definitions with synthetic audio generation
        this.soundDefinitions = {
            // Movement sounds
            move: { url: null, volume: 0.15, loop: false, synth: 'move' },
            directionChange: { url: null, volume: 0.25, loop: false, synth: 'directionChange' },
            
            // Food collection sounds
            eatFood: { url: null, volume: 0.5, loop: false, synth: 'eatFood' },
            eatSpecial: { url: null, volume: 0.6, loop: false, synth: 'eatSpecial' },
            
            // Power-up sounds
            powerUp: { url: null, volume: 0.6, loop: false, synth: 'powerUp' },
            powerUpEnd: { url: null, volume: 0.4, loop: false, synth: 'powerUpEnd' },
            
            // Game state sounds
            gameStart: { url: null, volume: 0.5, loop: false, synth: 'gameStart' },
            levelUp: { url: null, volume: 0.7, loop: false, synth: 'levelUp' },
            collision: { url: null, volume: 0.8, loop: false, synth: 'collision' },
            gameOver: { url: null, volume: 0.7, loop: false, synth: 'gameOver' },
            highScore: { url: null, volume: 0.8, loop: false, synth: 'highScore' },
            pause: { url: null, volume: 0.4, loop: false, synth: 'pause' },
            resume: { url: null, volume: 0.4, loop: false, synth: 'resume' },
            
            // UI sounds
            buttonClick: { url: null, volume: 0.3, loop: false, synth: 'buttonClick' },
            menuOpen: { url: null, volume: 0.3, loop: false, synth: 'menuOpen' },
            menuClose: { url: null, volume: 0.3, loop: false, synth: 'menuClose' },
            toggleOn: { url: null, volume: 0.25, loop: false, synth: 'toggleOn' },
            toggleOff: { url: null, volume: 0.25, loop: false, synth: 'toggleOff' },
            sliderMove: { url: null, volume: 0.15, loop: false, synth: 'sliderMove' },
            themeChange: { url: null, volume: 0.35, loop: false, synth: 'themeChange' },
            
            // Achievement sound
            achievement: { url: null, volume: 0.7, loop: false, synth: 'achievement' },
            
            // Background music
            bgMusicGameplay: { url: null, volume: 0.25, loop: true, synth: null },
            bgMusicMenu: { url: null, volume: 0.2, loop: true, synth: null }
        };
        
        // Current music track
        this.currentMusicTrack = null;
    }

    /**
     * Initialize audio system
     */
    async init() {
        if (this.initialized) return;

        try {
            // Create audio context if supported
            if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
                this.audioContext = new (AudioContext || webkitAudioContext)();
            }

            // Preload sounds (in a real implementation, these would load actual audio files)
            await this.preloadSounds();
            
            this.initialized = true;
            console.log('Audio system initialized');
        } catch (error) {
            console.error('Failed to initialize audio system:', error);
        }
    }

    /**
     * Preload all sound effects
     */
    async preloadSounds() {
        const promises = [];

        for (const [name, definition] of Object.entries(this.soundDefinitions)) {
            if (definition.url) {
                promises.push(this.loadSound(name, definition));
            } else {
                // Create placeholder audio for demo purposes
                this.sounds[name] = this.createPlaceholderAudio(definition);
            }
        }

        try {
            await Promise.all(promises);
            console.log('All sounds preloaded');
        } catch (error) {
            console.error('Error preloading sounds:', error);
        }
    }

    /**
     * Load a single sound
     */
    async loadSound(name, definition) {
        return new Promise((resolve, reject) => {
            const audio = new Audio(definition.url);
            audio.preload = 'auto';
            audio.volume = definition.volume * this.masterVolume;
            audio.loop = definition.loop;

            audio.addEventListener('canplaythrough', () => {
                this.sounds[name] = audio;
                resolve();
            }, { once: true });

            audio.addEventListener('error', (error) => {
                console.error(`Failed to load sound: ${name}`, error);
                reject(error);
            });

            audio.load();
        });
    }

    /**
     * Create placeholder audio (for demo without actual audio files)
     */
    createPlaceholderAudio(definition) {
        return {
            play: () => {
                // Placeholder - would play actual audio
                console.log(`[Audio] Playing sound (volume: ${definition.volume})`);
            },
            pause: () => {},
            currentTime: 0,
            volume: definition.volume,
            loop: definition.loop
        };
    }

    /**
     * Play a sound effect
     */
    playSound(soundName, volumeOverride = null) {
        if (!this.initialized || this.isMuted || !this.soundEffectsEnabled) {
            return;
        }

        const soundDef = this.soundDefinitions[soundName];
        if (!soundDef) {
            console.warn(`Sound definition not found: ${soundName}`);
            return;
        }

        // If sound has synth type and no URL, use synthetic sound
        if (soundDef.synth && !soundDef.url) {
            this.playSyntheticSound(soundDef.synth);
            return;
        }

        const sound = this.sounds[soundName];
        if (!sound) {
            // Fallback to synthetic if available
            if (soundDef.synth) {
                this.playSyntheticSound(soundDef.synth);
            } else {
                console.warn(`Sound not found: ${soundName}`);
            }
            return;
        }

        try {
            // Clone the audio for overlapping sounds
            const audioClone = sound.cloneNode ? sound.cloneNode() : sound;
            
            // Set volume
            const volume = volumeOverride !== null ? volumeOverride : sound.volume;
            audioClone.volume = volume * this.masterVolume;

            // Play the sound
            const playPromise = audioClone.play();
            
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.warn(`Error playing sound ${soundName}:`, error);
                });
            }

            // Clean up after playing (for non-looping sounds)
            if (!sound.loop) {
                audioClone.addEventListener('ended', () => {
                    audioClone.remove?.();
                });
            }
        } catch (error) {
            console.error(`Error playing sound ${soundName}:`, error);
        }
    }

    /**
     * Play background music
     */
    playMusic(trackName = 'bgMusicGameplay') {
        if (!this.initialized || this.isMuted || !this.musicEnabled) {
            return;
        }

        // Stop current music if playing
        this.stopMusic();

        const music = this.sounds[trackName];
        if (!music) {
            console.warn(`Background music not found: ${trackName}`);
            return;
        }

        try {
            const soundDef = this.soundDefinitions[trackName];
            music.volume = (soundDef?.volume || 0.3) * this.masterVolume;
            music.loop = true;
            
            const playPromise = music.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.warn('Error playing background music:', error);
                });
            }
            
            this.music = music;
            this.currentMusicTrack = trackName;
        } catch (error) {
            console.error('Error playing background music:', error);
        }
    }

    /**
     * Stop background music
     */
    stopMusic() {
        if (this.music) {
            this.music.pause();
            this.music.currentTime = 0;
            this.music = null;
            this.currentMusicTrack = null;
        }
    }

    /**
     * Pause background music
     */
    pauseMusic() {
        if (this.music) {
            this.music.pause();
        }
    }

    /**
     * Resume background music
     */
    resumeMusic() {
        if (this.music && this.musicEnabled && !this.isMuted) {
            this.music.play().catch(error => {
                console.warn('Error resuming background music:', error);
            });
        }
    }

    /**
     * Set master volume (0-1)
     */
    setVolume(volume) {
        this.masterVolume = Utils.clamp(volume, 0, 1);
        
        // Update all sound volumes
        Object.values(this.sounds).forEach(sound => {
            if (sound && sound.volume !== undefined) {
                const baseVolume = this.soundDefinitions[Object.keys(this.sounds).find(key => this.sounds[key] === sound)]?.volume || 0.5;
                sound.volume = baseVolume * this.masterVolume;
            }
        });

        // Update music volume
        if (this.music) {
            this.music.volume = 0.3 * this.masterVolume;
        }
    }

    /**
     * Get current volume
     */
    getVolume() {
        return this.masterVolume;
    }

    /**
     * Toggle mute
     */
    toggleMute() {
        this.isMuted = !this.isMuted;
        
        if (this.isMuted) {
            this.pauseMusic();
        } else if (this.musicEnabled) {
            this.resumeMusic();
        }
        
        return this.isMuted;
    }

    /**
     * Set mute state
     */
    setMute(muted) {
        this.isMuted = muted;
        
        if (this.isMuted) {
            this.pauseMusic();
        } else if (this.musicEnabled) {
            this.resumeMusic();
        }
    }

    /**
     * Toggle sound effects
     */
    toggleSoundEffects() {
        this.soundEffectsEnabled = !this.soundEffectsEnabled;
        return this.soundEffectsEnabled;
    }

    /**
     * Set sound effects enabled
     */
    setSoundEffects(enabled) {
        this.soundEffectsEnabled = enabled;
    }

    /**
     * Toggle background music
     */
    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        
        if (this.musicEnabled && !this.isMuted) {
            this.playMusic();
        } else {
            this.stopMusic();
        }
        
        return this.musicEnabled;
    }

    /**
     * Set background music enabled
     */
    setMusic(enabled) {
        this.musicEnabled = enabled;
        
        if (this.musicEnabled && !this.isMuted) {
            this.playMusic();
        } else {
            this.stopMusic();
        }
    }

    /**
     * Stop all sounds
     */
    stopAll() {
        Object.values(this.sounds).forEach(sound => {
            if (sound && sound.pause) {
                sound.pause();
                sound.currentTime = 0;
            }
        });
        
        this.stopMusic();
    }

    /**
     * Resume audio context (needed for some browsers)
     */
    resumeAudioContext() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    /**
     * Load settings from storage
     */
    loadSettings(settings) {
        if (settings.volume !== undefined) {
            this.setVolume(settings.volume);
        }
        if (settings.soundEffects !== undefined) {
            this.setSoundEffects(settings.soundEffects);
        }
        if (settings.backgroundMusic !== undefined) {
            this.setMusic(settings.backgroundMusic);
        }
    }

    /**
     * Get current settings
     */
    getSettings() {
        return {
            volume: this.masterVolume,
            soundEffects: this.soundEffectsEnabled,
            backgroundMusic: this.musicEnabled,
            muted: this.isMuted
        };
    }

    /**
     * Fade in audio
     */
    fadeIn(audio, duration = 1000, targetVolume = null) {
        if (!audio) return;

        const target = targetVolume !== null ? targetVolume : audio.volume;
        const startVolume = 0;
        const startTime = Date.now();

        audio.volume = startVolume;
        audio.play();

        const fade = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            audio.volume = startVolume + (target - startVolume) * progress;

            if (progress < 1) {
                requestAnimationFrame(fade);
            }
        };

        fade();
    }

    /**
     * Fade out audio
     */
    fadeOut(audio, duration = 1000) {
        if (!audio) return;

        const startVolume = audio.volume;
        const startTime = Date.now();

        const fade = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            audio.volume = startVolume * (1 - progress);

            if (progress < 1) {
                requestAnimationFrame(fade);
            } else {
                audio.pause();
                audio.currentTime = 0;
            }
        };

        fade();
    }

    /**
     * Create oscillator tone (for simple beeps without audio files)
     */
    playTone(frequency = 440, duration = 200, type = 'sine') {
        if (!this.audioContext || this.isMuted || !this.soundEffectsEnabled) {
            return;
        }

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.value = frequency;
            oscillator.type = type;

            gainNode.gain.setValueAtTime(0.3 * this.masterVolume, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + duration / 1000);
        } catch (error) {
            console.error('Error playing tone:', error);
        }
    }

    /**
     * Play synthetic sound effect based on type
     */
    playSyntheticSound(soundType) {
        if (!this.audioContext || this.isMuted || !this.soundEffectsEnabled) {
            return;
        }

        // Resume AudioContext if suspended (browser autoplay policy)
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        try {
            switch(soundType) {
                case 'move':
                    this.synthMove(now);
                    break;
                case 'directionChange':
                    this.synthDirectionChange(now);
                    break;
                case 'eatFood':
                    this.synthEatFood(now);
                    break;
                case 'eatSpecial':
                    this.synthEatSpecial(now);
                    break;
                case 'powerUp':
                    this.synthPowerUp(now);
                    break;
                case 'powerUpEnd':
                    this.synthPowerUpEnd(now);
                    break;
                case 'gameStart':
                    this.synthGameStart(now);
                    break;
                case 'levelUp':
                    this.synthLevelUp(now);
                    break;
                case 'collision':
                    this.synthCollision(now);
                    break;
                case 'gameOver':
                    this.synthGameOver(now);
                    break;
                case 'highScore':
                    this.synthHighScore(now);
                    break;
                case 'pause':
                    this.synthPause(now);
                    break;
                case 'resume':
                    this.synthResume(now);
                    break;
                case 'buttonClick':
                    this.synthButtonClick(now);
                    break;
                case 'menuOpen':
                    this.synthMenuOpen(now);
                    break;
                case 'menuClose':
                    this.synthMenuClose(now);
                    break;
                case 'toggleOn':
                    this.synthToggleOn(now);
                    break;
                case 'toggleOff':
                    this.synthToggleOff(now);
                    break;
                case 'sliderMove':
                    this.synthSliderMove(now);
                    break;
                case 'themeChange':
                    this.synthThemeChange(now);
                    break;
                case 'achievement':
                    this.synthAchievement(now);
                    break;
                default:
                    console.warn(`Unknown synthetic sound type: ${soundType}`);
            }
        } catch (error) {
            console.error(`Error playing synthetic sound ${soundType}:`, error);
        }
    }

    // Synthetic sound generators
    synthMove(now) {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.value = 200;
        osc.type = 'square';
        gain.gain.setValueAtTime(0.05 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
    }

    synthDirectionChange(now) {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.03);
        osc.type = 'square';
        gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
    }

    synthEatFood(now) {
        // Chomp sound - two quick tones
        for (let i = 0; i < 2; i++) {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain).connect(this.audioContext.destination);
            const startTime = now + (i * 0.05);
            osc.frequency.value = 400 + (i * 100);
            osc.type = 'square';
            gain.gain.setValueAtTime(0.25 * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.08);
            osc.start(startTime);
            osc.stop(startTime + 0.08);
        }
    }

    synthEatSpecial(now) {
        // Power-up chime - ascending notes
        const notes = [523, 659, 784, 1047]; // C, E, G, C
        notes.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain).connect(this.audioContext.destination);
            const startTime = now + (i * 0.06);
            osc.frequency.value = freq;
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.3 * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);
            osc.start(startTime);
            osc.stop(startTime + 0.15);
        });
    }

    synthPowerUp(now) {
        // Rising sweep
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.3);
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.3 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    }

    synthPowerUpEnd(now) {
        // Falling sweep
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.2);
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.2 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
    }

    synthGameStart(now) {
        // Energetic ascending arpeggio
        const notes = [262, 330, 392, 523]; // C, E, G, C
        notes.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain).connect(this.audioContext.destination);
            const startTime = now + (i * 0.1);
            osc.frequency.value = freq;
            osc.type = 'square';
            gain.gain.setValueAtTime(0.25 * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);
            osc.start(startTime);
            osc.stop(startTime + 0.2);
        });
    }

    synthLevelUp(now) {
        // Victory fanfare
        const melody = [523, 659, 784, 1047, 1319]; // C, E, G, C, E
        melody.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain).connect(this.audioContext.destination);
            const startTime = now + (i * 0.08);
            osc.frequency.value = freq;
            osc.type = 'square';
            gain.gain.setValueAtTime(0.35 * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.25);
            osc.start(startTime);
            osc.stop(startTime + 0.25);
        });
    }

    synthCollision(now) {
        // Harsh noise burst
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(100, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.2);
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.4 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
    }

    synthGameOver(now) {
        // Descending sad melody
        const notes = [523, 494, 440, 392, 349]; // C, B, A, G, F
        notes.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain).connect(this.audioContext.destination);
            const startTime = now + (i * 0.15);
            osc.frequency.value = freq;
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.3 * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
            osc.start(startTime);
            osc.stop(startTime + 0.3);
        });
    }

    synthHighScore(now) {
        // Celebratory ascending scale
        const notes = [262, 330, 392, 523, 659, 784, 1047]; // C major scale
        notes.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.connect(gain).connect(this.audioContext.destination);
            const startTime = now + (i * 0.08);
            osc.frequency.value = freq;
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.4 * this.masterVolume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
            osc.start(startTime);
            osc.stop(startTime + 0.3);
        });
    }

    synthPause(now) {
        // Descending tone
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.15);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.2 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
    }

    synthResume(now) {
        // Ascending tone
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.15);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.2 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
    }

    synthButtonClick(now) {
        // Short click
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.value = 1000;
        osc.type = 'square';
        gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
    }

    synthMenuOpen(now) {
        // Quick ascending chirp
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    synthMenuClose(now) {
        // Quick descending chirp
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.1);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    synthToggleOn(now) {
        // Positive beep
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.value = 880;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.12 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    synthToggleOff(now) {
        // Neutral beep
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.value = 440;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.12 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    synthSliderMove(now) {
        // Very short tick
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.value = 600;
        osc.type = 'square';
        gain.gain.setValueAtTime(0.08 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.02);
        osc.start(now);
        osc.stop(now + 0.02);
    }

    synthThemeChange(now) {
        // Transition sweep
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain).connect(this.audioContext.destination);
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
        osc.type = 'triangle';
        gain.gain.setValueAtTime(0.18 * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
    }

    synthAchievement(now) {
        // Triumphant chord progression
        const chords = [
            [523, 659, 784],  // C major
            [587, 740, 880],  // D major
            [659, 831, 988]   // E major
        ];
        chords.forEach((chord, i) => {
            chord.forEach(freq => {
                const osc = this.audioContext.createOscillator();
                const gain = this.audioContext.createGain();
                osc.connect(gain).connect(this.audioContext.destination);
                const startTime = now + (i * 0.2);
                osc.frequency.value = freq;
                osc.type = 'sine';
                gain.gain.setValueAtTime(0.15 * this.masterVolume, startTime);
                gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);
                osc.start(startTime);
                osc.stop(startTime + 0.4);
            });
        });
    }

    /**
     * Cleanup
     */
    destroy() {
        this.stopAll();
        
        if (this.audioContext) {
            this.audioContext.close();
        }
        
        this.sounds = {};
        this.music = null;
        this.initialized = false;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioManager;
}
