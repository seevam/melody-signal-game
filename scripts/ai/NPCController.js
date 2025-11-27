export default class NPCController {
    constructor(scene, config) {
        this.scene = scene;
        this.config = config;

        // Create NPC sprite (placeholder) - only if texture doesn't exist
        const textureKey = `npc_${config.id}`;
        if (!scene.textures.exists(textureKey)) {
            const graphics = scene.add.graphics();
            const color = this.getColorForType(config.type);
            graphics.fillStyle(color, 1);
            graphics.fillRect(0, 0, 32, 48);
            graphics.generateTexture(textureKey, 32, 48);
            graphics.destroy();
        }

        this.sprite = scene.physics.add.sprite(config.position.x, config.position.y, textureKey);
        this.sprite.setCollideWorldBounds(true);

        // Properties
        this.type = config.type;
        this.name = config.name;
        this.behavior = config.behavior || 'idle';
        this.state = 'idle';
        this.detectionRange = config.detectionRange || 200;
        this.detectionAngle = config.detectionAngle || 90;
        this.facing = 'right';
        this.alertLevel = 0;
        this.suspicionRate = config.suspicionRate || 10;
        this.alertThreshold = config.alertThreshold || 50;

        // Patrol
        this.patrolPoints = config.patrolPoints || [];
        this.currentPatrolIndex = 0;
        this.patrolSpeed = config.patrolSpeed || 80;
        this.idleTimer = 0;

        // Vision cone visualization (for debugging)
        this.visionCone = null;
        this.showVisionCone = false;

        // Look pattern for stationary NPCs
        this.lookPattern = ['down', 'left', 'down', 'right'];
        this.lookPatternIndex = 0;
        this.lookTimer = 0;
        this.lookDuration = 2000; // 2 seconds per direction
        this.typingDuration = 16000; // 16 seconds typing
    }

    getColorForType(type) {
        const colors = {
            'receptionist': 0xe74c3c,
            'security': 0x3498db,
            'ally': 0x2ecc71,
            'background': 0x95a5a6
        };
        return colors[type] || 0x7f8c8d;
    }

    update(deltaTime, player) {
        const dt = deltaTime / 1000;

        switch (this.behavior) {
            case 'idle':
                this.idleBehavior(deltaTime);
                break;
            case 'stationary_lookpattern':
                this.lookPatternBehavior(deltaTime);
                break;
            case 'patrol':
                this.patrolBehavior(deltaTime);
                break;
            case 'stationary':
                // Do nothing, just stand there
                break;
        }

        // Update state based on alert level
        if (this.alertLevel > 0 && this.state !== 'chase') {
            this.alertLevel = Math.max(0, this.alertLevel - 5 * dt);
        }

        // Update vision cone visualization if enabled
        if (this.showVisionCone) {
            this.updateVisionCone();
        }
    }

    lookPatternBehavior(deltaTime) {
        this.lookTimer += deltaTime;

        if (this.lookPatternIndex === 0 || this.lookPatternIndex === 2) {
            // Typing phases (head down)
            if (this.lookTimer >= this.typingDuration) {
                this.lookTimer = 0;
                this.lookPatternIndex = (this.lookPatternIndex + 1) % this.lookPattern.length;
                this.facing = this.lookPattern[this.lookPatternIndex];
            }
        } else {
            // Looking phases
            if (this.lookTimer >= this.lookDuration) {
                this.lookTimer = 0;
                this.lookPatternIndex = (this.lookPatternIndex + 1) % this.lookPattern.length;
                this.facing = this.lookPattern[this.lookPatternIndex];
            }
        }
    }

    patrolBehavior(deltaTime) {
        if (this.patrolPoints.length === 0) return;

        if (this.idleTimer > 0) {
            this.idleTimer -= deltaTime;
            return;
        }

        const target = this.patrolPoints[this.currentPatrolIndex];
        const distance = Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y,
            target.x, target.y
        );

        if (distance < 10) {
            // Reached patrol point
            this.currentPatrolIndex = (this.currentPatrolIndex + 1) % this.patrolPoints.length;
            this.idleTimer = 3000; // Pause for 3 seconds
            this.sprite.setVelocity(0, 0);
        } else {
            // Move toward target
            const dt = deltaTime / 1000;
            const angle = Phaser.Math.Angle.Between(
                this.sprite.x, this.sprite.y,
                target.x, target.y
            );

            const velocityX = Math.cos(angle) * this.patrolSpeed;
            const velocityY = Math.sin(angle) * this.patrolSpeed;

            this.sprite.setVelocity(velocityX, velocityY);
            this.facing = velocityX > 0 ? 'right' : 'left';
            this.sprite.flipX = this.facing === 'left';
        }
    }

    idleBehavior(deltaTime) {
        // Simple idle, no movement
        this.sprite.setVelocity(0, 0);
    }

    canSeePlayer(player) {
        const playerPos = player.getPosition();

        // Calculate distance
        const distance = Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y,
            playerPos.x, playerPos.y
        );

        if (distance > this.detectionRange) return false;

        // If looking down (typing), can't see player
        if (this.facing === 'down') return false;

        // Calculate angle to player
        const angleToPlayer = Phaser.Math.Angle.Between(
            this.sprite.x, this.sprite.y,
            playerPos.x, playerPos.y
        ) * Phaser.Math.RAD_TO_DEG;

        // Determine facing angle
        let facingAngle;
        switch (this.facing) {
            case 'right': facingAngle = 0; break;
            case 'left': facingAngle = 180; break;
            case 'up': facingAngle = -90; break;
            case 'down': facingAngle = 90; break;
            default: facingAngle = 0;
        }

        // Normalize angles
        let angleDiff = Math.abs(angleToPlayer - facingAngle);
        if (angleDiff > 180) angleDiff = 360 - angleDiff;

        // Check if within detection cone
        if (angleDiff <= this.detectionAngle / 2) {
            // Player is hiding
            if (player.isHiding) {
                return false;
            }

            // Simple line of sight check (no obstacles for now)
            return true;
        }

        return false;
    }

    enterAlertState() {
        if (this.state === 'alert') return;

        this.state = 'alert';
        console.log(`${this.name} is now alert!`);

        if (this.type === 'security') {
            this.state = 'chase';
        }
    }

    interact(player) {
        console.log(`Interacting with ${this.name}`);
        this.scene.events.emit('start-dialogue', {
            npcId: this.config.id,
            npcName: this.name,
            dialogueKey: this.config.dialogue
        });
    }

    updateVisionCone() {
        if (this.visionCone) {
            this.visionCone.clear();
        } else {
            this.visionCone = this.scene.add.graphics();
        }

        if (this.facing === 'down') return; // Don't show cone when looking down

        let facingAngle;
        switch (this.facing) {
            case 'right': facingAngle = 0; break;
            case 'left': facingAngle = 180; break;
            default: facingAngle = 0;
        }

        const startAngle = (facingAngle - this.detectionAngle / 2) * Phaser.Math.DEG_TO_RAD;
        const endAngle = (facingAngle + this.detectionAngle / 2) * Phaser.Math.DEG_TO_RAD;

        this.visionCone.fillStyle(0xffff00, 0.2);
        this.visionCone.beginPath();
        this.visionCone.moveTo(this.sprite.x, this.sprite.y);
        this.visionCone.arc(this.sprite.x, this.sprite.y, this.detectionRange, startAngle, endAngle);
        this.visionCone.closePath();
        this.visionCone.fillPath();
    }
}
