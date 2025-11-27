export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Title
        const title = this.add.text(width / 2, height / 3, 'BMAD ARCHITECT', {
            font: 'bold 48px Arial',
            fill: '#1a1a1a'
        });
        title.setOrigin(0.5);

        const subtitle = this.add.text(width / 2, height / 3 + 60, 'Signal Game', {
            font: '24px Arial',
            fill: '#666666'
        });
        subtitle.setOrigin(0.5);

        // Start button
        const startButton = this.add.text(width / 2, height / 2 + 50, 'START GAME', {
            font: 'bold 32px Arial',
            fill: '#ffffff',
            backgroundColor: '#2a9d8f',
            padding: { x: 30, y: 15 }
        });
        startButton.setOrigin(0.5);
        startButton.setInteractive({ useHandCursor: true });

        startButton.on('pointerover', () => {
            startButton.setStyle({ backgroundColor: '#264653' });
        });

        startButton.on('pointerout', () => {
            startButton.setStyle({ backgroundColor: '#2a9d8f' });
        });

        startButton.on('pointerdown', () => {
            this.scene.start('Level1Scene');
        });

        // Instructions
        const instructions = this.add.text(width / 2, height - 100,
            'Controls: WASD/Arrows - Move | SHIFT - Sprint | SPACE - Jump | E - Interact', {
            font: '16px Arial',
            fill: '#666666'
        });
        instructions.setOrigin(0.5);

        // Story intro
        const story = this.add.text(width / 2, height / 2 - 50,
            'Your sister Fiona died under mysterious circumstances.\nInfiltrate Saint Cross Hospital to uncover the truth.', {
            font: '18px Arial',
            fill: '#333333',
            align: 'center'
        });
        story.setOrigin(0.5);
    }
}
