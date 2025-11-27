import PlayerController from '../player/PlayerController.js';
import StealthSystem from '../systems/StealthSystem.js';
import NPCController from '../ai/NPCController.js';
import HUDController from '../ui/HUDController.js';

export default class Level1Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'Level1Scene' });
        this.levelConfig = null;
        this.dialogues = null;
        this.objectives = [];
        this.interactables = [];
        this.collectedItems = [];
    }

    preload() {
        console.log('Level1Scene: Starting preload...');

        // Load level configuration
        this.load.json('level1_config', '/data/level_config/level1_config.json');
        this.load.json('level1_dialogues', '/data/dialogues/level1_dialogues.json');

        // Add loading error handlers
        this.load.on('loaderror', (file) => {
            console.error('Error loading file:', file.key, file.url);
        });

        this.load.on('complete', () => {
            console.log('Level1Scene: Preload complete');
        });
    }

    create() {
        console.log('Level1Scene: Starting create...');

        // Load configurations
        this.levelConfig = this.cache.json.get('level1_config');
        this.dialogues = this.cache.json.get('level1_dialogues');

        // Check if data loaded successfully
        if (!this.levelConfig) {
            console.error('Failed to load level1_config.json');
            this.add.text(400, 300, 'Error: Failed to load level configuration', {
                font: '20px Arial',
                fill: '#ff0000'
            });
            return;
        }

        if (!this.dialogues) {
            console.error('Failed to load level1_dialogues.json');
        }

        console.log('Level config loaded:', this.levelConfig);

        // Set world bounds
        this.physics.world.setBounds(0, 0, this.levelConfig.environment.worldWidth, 800);

        // Create level environment
        this.createEnvironment();

        // Initialize systems
        this.stealthSystem = new StealthSystem(this);
        this.hud = new HUDController(this);

        // Create player
        const startPos = this.levelConfig.player.startPosition;
        this.player = new PlayerController(this, startPos.x, startPos.y);

        // Create NPCs
        this.npcs = [];
        for (let npcConfig of this.levelConfig.npcs) {
            const npc = new NPCController(this, npcConfig);
            this.npcs.push(npc);
        }

        // Create interactable objects
        this.createInteractables();

        // Set up camera
        this.cameras.main.setBounds(0, 0, this.levelConfig.environment.worldWidth, 800);
        this.cameras.main.startFollow(this.player.sprite, true, 0.1, 0.1);

        // Initialize objectives
        this.objectives = this.levelConfig.objectives.map(obj => ({...obj}));
        this.hud.updateObjectives(this.objectives);

        // Set up event listeners
        this.setupEventListeners();

        // Show intro
        this.showIntro();

        // Enable debug mode (press D to toggle vision cones)
        this.input.keyboard.on('keydown-D', () => {
            this.npcs.forEach(npc => {
                npc.showVisionCone = !npc.showVisionCone;
                if (!npc.showVisionCone && npc.visionCone) {
                    npc.visionCone.destroy();
                    npc.visionCone = null;
                }
            });
        });
    }

    createEnvironment() {
        // Create ground
        const groundHeight = 50;
        const groundY = 650;

        // Create platform graphics
        const platforms = this.physics.add.staticGroup();

        // Main floor
        const floorGraphics = this.add.graphics();
        floorGraphics.fillStyle(0xcccccc, 1);
        floorGraphics.fillRect(0, groundY, this.levelConfig.environment.worldWidth, groundHeight);

        // Add walls pattern
        for (let x = 0; x < this.levelConfig.environment.worldWidth; x += 100) {
            floorGraphics.fillStyle(0xdddddd, 1);
            floorGraphics.fillRect(x, groundY, 98, groundHeight);
        }

        // Create actual physics platform
        const ground = platforms.create(this.levelConfig.environment.worldWidth / 2, groundY + groundHeight / 2, null);
        ground.setSize(this.levelConfig.environment.worldWidth, groundHeight);
        ground.refreshBody();

        // Add smaller platforms (for jumping practice)
        const platformGraphics = this.add.graphics();
        platformGraphics.fillStyle(0x999999, 1);

        const platformData = [
            { x: 300, y: 550, width: 100, height: 20 },
            { x: 500, y: 500, width: 100, height: 20 },
            { x: 700, y: 450, width: 100, height: 20 }
        ];

        for (let pData of platformData) {
            platformGraphics.fillRect(pData.x - pData.width / 2, pData.y - pData.height / 2, pData.width, pData.height);
            const platform = platforms.create(pData.x, pData.y, null);
            platform.setSize(pData.width, pData.height);
            platform.refreshBody();
        }

        // Add background elements
        this.createBackgroundElements();

        // Collide player with platforms
        this.physics.add.collider(this.player.sprite, platforms);

        // Collide NPCs with platforms
        this.npcs.forEach(npc => {
            this.physics.add.collider(npc.sprite, platforms);
        });

        this.platforms = platforms;
    }

    createBackgroundElements() {
        // Hospital sign
        const signText = this.add.text(100, 100, 'SAINT CROSS HOSPITAL', {
            font: 'bold 24px Arial',
            fill: '#2c3e50'
        });

        // Windows
        const windowGraphics = this.add.graphics();
        windowGraphics.fillStyle(0x87ceeb, 0.5);
        for (let i = 0; i < 5; i++) {
            windowGraphics.fillRect(200 + i * 150, 200, 80, 120);
        }

        // Reception desk
        const deskGraphics = this.add.graphics();
        deskGraphics.fillStyle(0x8b4513, 1);
        deskGraphics.fillRect(950, 580, 128, 64);

        // Desk label
        const deskLabel = this.add.text(1014, 595, 'RECEPTION', {
            font: 'bold 12px Arial',
            fill: '#ffffff'
        });
        deskLabel.setOrigin(0.5);
    }

    createInteractables() {
        for (let config of this.levelConfig.interactables) {
            const graphics = this.add.graphics();

            if (config.type === 'desk') {
                graphics.fillStyle(0x8b4513, 1);
            } else if (config.type === 'cabinet') {
                graphics.fillStyle(0x696969, 1);
            }

            graphics.fillRect(
                config.position.x - config.width / 2,
                config.position.y - config.height / 2,
                config.width,
                config.height
            );

            const interactable = {
                id: config.id,
                x: config.position.x,
                y: config.position.y,
                interactPrompt: config.interactPrompt,
                interact: (player) => this.handleInteraction(config.id, player)
            };

            this.interactables.push(interactable);
        }
    }

    handleInteraction(objectId, player) {
        console.log(`Interacting with ${objectId}`);

        if (objectId === 'reception_desk') {
            this.hud.showNotification('Found a hospital map!');
            this.completeObjective('obj_04');
            this.collectedItems.push('hospital_map');
        } else if (objectId === 'filing_cabinet') {
            this.hud.showNotification('Found Fiona\'s admission papers!');
            this.completeObjective('obj_05');
            this.collectedItems.push('fiona_papers');
        }

        this.checkLevelComplete();
    }

    setupEventListeners() {
        this.events.on('suspicion-changed', (level) => {
            this.hud.updateSuspicion(level);
        });

        this.events.on('start-dialogue', (data) => {
            this.startDialogue(data);
        });

        this.events.on('game-over', (data) => {
            this.handleGameOver(data);
        });
    }

    showIntro() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.8);
        overlay.setScrollFactor(0);

        const titleText = this.add.text(width / 2, height / 3, 'Saint Cross Hospital - Day 1', {
            font: 'bold 32px Arial',
            fill: '#ffffff'
        });
        titleText.setScrollFactor(0);
        titleText.setOrigin(0.5);

        const storyText = this.add.text(width / 2, height / 2,
            '"Fiona... how could this happen?"\n\n' +
            '"The official report says \'natural causes.\' But I know better."\n\n' +
            '"I\'ll find out what really happened to you."', {
            font: '18px Arial',
            fill: '#ffffff',
            align: 'center',
            lineSpacing: 10
        });
        storyText.setScrollFactor(0);
        storyText.setOrigin(0.5);

        const continueText = this.add.text(width / 2, height - 100, 'Click to continue', {
            font: '16px Arial',
            fill: '#aaaaaa'
        });
        continueText.setScrollFactor(0);
        continueText.setOrigin(0.5);

        this.input.once('pointerdown', () => {
            overlay.destroy();
            titleText.destroy();
            storyText.destroy();
            continueText.destroy();
            this.completeObjective('obj_01');
        });
    }

    startDialogue(data) {
        const dialogueData = this.dialogues[data.dialogueKey];
        if (!dialogueData) return;

        const firstNode = dialogueData.greeting || dialogueData.first_meeting;
        if (!firstNode) return;

        this.showDialogueBox(firstNode, data.dialogueKey);
    }

    showDialogueBox(node, dialogueKey) {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Pause game
        this.player.canMove = false;

        // Create dialogue UI
        const dialogueBox = this.add.rectangle(width / 2, height - 150, width - 100, 200, 0x000000, 0.9);
        dialogueBox.setScrollFactor(0);

        const speakerText = this.add.text(width / 2, height - 230, node.speaker || 'NPC', {
            font: 'bold 20px Arial',
            fill: '#f39c12'
        });
        speakerText.setScrollFactor(0);
        speakerText.setOrigin(0.5);

        const dialogueText = this.add.text(width / 2, height - 180, node.text, {
            font: '16px Arial',
            fill: '#ffffff',
            wordWrap: { width: width - 150 },
            align: 'center'
        });
        dialogueText.setScrollFactor(0);
        dialogueText.setOrigin(0.5);

        // Response buttons
        if (node.responses) {
            let yOffset = 0;
            for (let i = 0; i < node.responses.length; i++) {
                const response = node.responses[i];
                const button = this.add.text(width / 2, height - 100 + yOffset, `> ${response.text}`, {
                    font: '14px Arial',
                    fill: '#3498db'
                });
                button.setScrollFactor(0);
                button.setOrigin(0.5);
                button.setInteractive({ useHandCursor: true });

                button.on('pointerover', () => {
                    button.setStyle({ fill: '#2ecc71' });
                });

                button.on('pointerout', () => {
                    button.setStyle({ fill: '#3498db' });
                });

                button.on('pointerdown', () => {
                    if (response.suspicionIncrease) {
                        this.stealthSystem.increaseSuspicion(response.suspicionIncrease);
                    }

                    dialogueBox.destroy();
                    speakerText.destroy();
                    dialogueText.destroy();
                    button.destroy();

                    if (response.nextNode) {
                        const nextNodeData = this.dialogues[dialogueKey][response.nextNode];
                        if (nextNodeData) {
                            if (nextNodeData.objectiveComplete) {
                                this.completeObjective(nextNodeData.objectiveComplete);
                            }
                            this.showDialogueBox(nextNodeData, dialogueKey);
                        } else {
                            this.player.canMove = true;
                        }
                    } else {
                        this.player.canMove = true;
                    }
                });

                yOffset += 30;
            }
        } else {
            const continueButton = this.add.text(width / 2, height - 80, 'Continue', {
                font: '16px Arial',
                fill: '#2ecc71'
            });
            continueButton.setScrollFactor(0);
            continueButton.setOrigin(0.5);
            continueButton.setInteractive({ useHandCursor: true });

            continueButton.on('pointerdown', () => {
                dialogueBox.destroy();
                speakerText.destroy();
                dialogueText.destroy();
                continueButton.destroy();
                this.player.canMove = true;

                if (node.objectiveComplete) {
                    this.completeObjective(node.objectiveComplete);
                }
            });
        }
    }

    completeObjective(objectiveId) {
        const objective = this.objectives.find(obj => obj.id === objectiveId);
        if (objective && !objective.completed) {
            objective.completed = true;
            this.hud.updateObjectives(this.objectives);
            this.hud.showNotification(`Objective Complete: ${objective.description}`);
            this.checkLevelComplete();
        }
    }

    checkLevelComplete() {
        const allPrimaryComplete = this.objectives
            .filter(obj => obj.required)
            .every(obj => obj.completed);

        if (allPrimaryComplete) {
            this.time.delayedCall(1000, () => {
                this.showLevelComplete();
            });
        }
    }

    showLevelComplete() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.9);
        overlay.setScrollFactor(0);

        const title = this.add.text(width / 2, height / 3, 'LEVEL COMPLETE!', {
            font: 'bold 48px Arial',
            fill: '#2ecc71'
        });
        title.setScrollFactor(0);
        title.setOrigin(0.5);

        const stats = this.add.text(width / 2, height / 2,
            `Objectives Completed: ${this.objectives.filter(o => o.completed).length}/${this.objectives.length}\n` +
            `Suspicion Level: ${Math.round(this.stealthSystem.getSuspicionLevel())}%\n` +
            `Items Collected: ${this.collectedItems.length}`, {
            font: '20px Arial',
            fill: '#ffffff',
            align: 'center',
            lineSpacing: 15
        });
        stats.setScrollFactor(0);
        stats.setOrigin(0.5);

        const continueText = this.add.text(width / 2, height - 100,
            'Level 2 coming soon!\nClick to return to menu', {
            font: '18px Arial',
            fill: '#aaaaaa',
            align: 'center'
        });
        continueText.setScrollFactor(0);
        continueText.setOrigin(0.5);

        this.input.once('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }

    handleGameOver(data) {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.9);
        overlay.setScrollFactor(0);

        const title = this.add.text(width / 2, height / 3, 'CAUGHT!', {
            font: 'bold 48px Arial',
            fill: '#e74c3c'
        });
        title.setScrollFactor(0);
        title.setOrigin(0.5);

        const message = this.add.text(width / 2, height / 2,
            'You were caught by hospital security.\nYour investigation has been compromised.', {
            font: '20px Arial',
            fill: '#ffffff',
            align: 'center',
            lineSpacing: 15
        });
        message.setScrollFactor(0);
        message.setOrigin(0.5);

        const retryText = this.add.text(width / 2, height - 100, 'Click to retry', {
            font: '18px Arial',
            fill: '#3498db'
        });
        retryText.setScrollFactor(0);
        retryText.setOrigin(0.5);
        retryText.setInteractive({ useHandCursor: true });

        retryText.on('pointerdown', () => {
            this.scene.restart();
        });
    }

    update(time, delta) {
        // Update player
        this.player.update(delta);

        // Update NPCs
        for (let npc of this.npcs) {
            npc.update(delta, this.player);
        }

        // Update stealth system
        this.stealthSystem.update(delta, this.player, this.npcs);

        // Update HUD
        this.hud.updateStamina(this.player.stamina, this.player.maxStamina);

        // Check for nearby interactables
        let nearestInteractable = null;
        let minDistance = 100;

        for (let interactable of this.interactables) {
            const distance = Phaser.Math.Distance.Between(
                this.player.sprite.x, this.player.sprite.y,
                interactable.x, interactable.y
            );

            if (distance < minDistance) {
                nearestInteractable = interactable;
                minDistance = distance;
            }
        }

        if (nearestInteractable && minDistance < 70) {
            this.hud.showInteractionPrompt(nearestInteractable.interactPrompt);
            this.player.interact([nearestInteractable]);
        } else {
            this.hud.hideInteractionPrompt();
        }

        // Check for NPC interactions
        for (let npc of this.npcs) {
            const distance = Phaser.Math.Distance.Between(
                this.player.sprite.x, this.player.sprite.y,
                npc.sprite.x, npc.sprite.y
            );

            if (distance < 70 && Phaser.Input.Keyboard.JustDown(this.player.keys.e)) {
                npc.interact(this.player);
            }
        }
    }
}
