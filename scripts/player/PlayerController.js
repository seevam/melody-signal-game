export default class PlayerController {
    constructor(scene, x, y) {
        this.scene = scene;

        // Create a simple rectangle as placeholder texture (if it doesn't exist)
        if (!scene.textures.exists('player')) {
            const graphics = scene.add.graphics();
            graphics.fillStyle(0x4a90e2, 1);
            graphics.fillRect(0, 0, 32, 48);
            graphics.generateTexture('player', 32, 48);
            graphics.destroy();
        }

        // Create player sprite with the texture
        this.sprite = scene.physics.add.sprite(x, y, 'player');

        // Physics properties
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setBounce(0);
        this.sprite.setSize(28, 44);
        this.sprite.setOffset(2, 4);

        // Player stats
        this.walkSpeed = 120;
        this.runSpeed = 240;
        this.jumpForce = -400;
        this.maxStamina = 100;
        this.stamina = 100;
        this.staminaDrainRate = 15;
        this.staminaRegenRate = 10;

        // State
        this.state = 'idle';
        this.isCrouching = false;
        this.isHiding = false;
        this.canMove = true;

        // Input
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.keys = {
            w: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            a: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            s: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
            d: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
            shift: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT),
            e: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            space: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
        };
    }

    update(delta) {
        if (!this.canMove || this.isHiding) {
            this.sprite.setVelocityX(0);
            return;
        }

        const deltaTime = delta / 1000; // Convert to seconds

        // Handle horizontal movement
        const isLeftPressed = this.cursors.left.isDown || this.keys.a.isDown;
        const isRightPressed = this.cursors.right.isDown || this.keys.d.isDown;
        const isRunning = this.keys.shift.isDown && this.stamina > 0;
        const speed = isRunning ? this.runSpeed : this.walkSpeed;

        if (isLeftPressed) {
            this.sprite.setVelocityX(-speed);
            this.sprite.flipX = true;
            this.state = isRunning ? 'running' : 'walking';

            if (isRunning) {
                this.drainStamina(deltaTime);
            }
        } else if (isRightPressed) {
            this.sprite.setVelocityX(speed);
            this.sprite.flipX = false;
            this.state = isRunning ? 'running' : 'walking';

            if (isRunning) {
                this.drainStamina(deltaTime);
            }
        } else {
            this.sprite.setVelocityX(0);
            if (this.sprite.body.touching.down) {
                this.state = 'idle';
            }
        }

        // Handle jumping
        if ((this.cursors.up.isDown || this.keys.w.isDown || this.keys.space.isDown) &&
            this.sprite.body.touching.down) {
            this.sprite.setVelocityY(this.jumpForce);
            this.state = 'jumping';
        }

        // Handle crouching
        if (this.cursors.down.isDown || this.keys.s.isDown) {
            if (this.sprite.body.touching.down) {
                this.isCrouching = true;
                this.sprite.setVelocityX(this.sprite.body.velocity.x * 0.5);
            }
        } else {
            this.isCrouching = false;
        }

        // Regenerate stamina when not running
        if (!isRunning && this.state !== 'running') {
            this.regenStamina(deltaTime);
        }

        // Update animation state
        this.updateAnimation();
    }

    drainStamina(deltaTime) {
        this.stamina = Math.max(0, this.stamina - this.staminaDrainRate * deltaTime);
    }

    regenStamina(deltaTime) {
        this.stamina = Math.min(this.maxStamina, this.stamina + this.staminaRegenRate * deltaTime);
    }

    updateAnimation() {
        // Placeholder for animation updates
        // Will be implemented when actual sprite sheets are added
    }

    interact(nearbyObjects) {
        if (Phaser.Input.Keyboard.JustDown(this.keys.e)) {
            // Find closest interactable object
            const interactRange = 50;
            for (let obj of nearbyObjects) {
                const distance = Phaser.Math.Distance.Between(
                    this.sprite.x, this.sprite.y,
                    obj.x, obj.y
                );

                if (distance < interactRange && obj.interact) {
                    obj.interact(this);
                    return true;
                }
            }
        }
        return false;
    }

    getPosition() {
        return { x: this.sprite.x, y: this.sprite.y };
    }

    setPosition(x, y) {
        this.sprite.setPosition(x, y);
    }

    hide() {
        this.isHiding = true;
        this.sprite.alpha = 0.3;
    }

    unhide() {
        this.isHiding = false;
        this.sprite.alpha = 1;
    }
}
