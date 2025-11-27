export default class StealthSystem {
    constructor(scene) {
        this.scene = scene;
        this.suspicionLevel = 0;
        this.maxSuspicion = 100;
        this.detectionThreshold = 75;
        this.naturalDecayRate = 5;
        this.isPlayerDetected = false;
        this.detectedBy = null;
    }

    update(deltaTime, player, npcs) {
        const dt = deltaTime / 1000; // Convert to seconds
        this.isPlayerDetected = false;

        // Check each NPC's line of sight
        for (let npc of npcs) {
            if (npc.canSeePlayer && npc.canSeePlayer(player)) {
                this.isPlayerDetected = true;
                this.detectedBy = npc;

                // Increase suspicion based on player state
                let suspicionRate = npc.suspicionRate || 10;

                // Reduce suspicion if player is walking normally
                if (player.state === 'walking') {
                    suspicionRate *= 0.5;
                }

                // Increase suspicion if player is running or in restricted area
                if (player.state === 'running') {
                    suspicionRate *= 1.5;
                }

                this.increaseSuspicion(suspicionRate * dt);

                if (this.suspicionLevel >= npc.alertThreshold) {
                    npc.enterAlertState();
                }
            }
        }

        // Natural suspicion decay when not detected and not hiding
        if (!this.isPlayerDetected && !player.isHiding) {
            this.decreaseSuspicion(this.naturalDecayRate * dt);
        }

        // Rapid decay when hiding
        if (player.isHiding) {
            this.decreaseSuspicion(this.naturalDecayRate * 3 * dt);
        }

        // Check for game over
        if (this.suspicionLevel >= this.detectionThreshold) {
            this.triggerGameOver();
        }
    }

    increaseSuspicion(amount) {
        const oldLevel = this.suspicionLevel;
        this.suspicionLevel = Math.min(this.suspicionLevel + amount, this.maxSuspicion);

        // Play alert sound when crossing thresholds
        if (oldLevel < 40 && this.suspicionLevel >= 40) {
            // Trigger suspicion music
            this.scene.events.emit('suspicion-rising');
        }

        this.scene.events.emit('suspicion-changed', this.suspicionLevel);
    }

    decreaseSuspicion(amount) {
        this.suspicionLevel = Math.max(this.suspicionLevel - amount, 0);
        this.scene.events.emit('suspicion-changed', this.suspicionLevel);
    }

    triggerGameOver() {
        console.log('Game Over - Caught!');
        this.scene.scene.pause();
        this.scene.events.emit('game-over', { reason: 'caught', suspicion: this.suspicionLevel });
    }

    reset() {
        this.suspicionLevel = 0;
        this.isPlayerDetected = false;
        this.detectedBy = null;
    }

    getSuspicionLevel() {
        return this.suspicionLevel;
    }

    getSuspicionPercentage() {
        return (this.suspicionLevel / this.maxSuspicion) * 100;
    }
}
