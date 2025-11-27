export default class HUDController {
    constructor(scene) {
        this.scene = scene;
        this.createHUD();
    }

    createHUD() {
        const width = this.scene.cameras.main.width;

        // Suspicion meter
        this.suspicionBg = this.scene.add.rectangle(width - 150, 30, 200, 30, 0x333333);
        this.suspicionBg.setScrollFactor(0);
        this.suspicionBg.setOrigin(0.5);

        this.suspicionBar = this.scene.add.rectangle(width - 150, 30, 190, 20, 0x2ecc71);
        this.suspicionBar.setScrollFactor(0);
        this.suspicionBar.setOrigin(0.5);

        this.suspicionText = this.scene.add.text(width - 150, 30, 'Suspicion: 0%', {
            font: '14px Arial',
            fill: '#ffffff'
        });
        this.suspicionText.setScrollFactor(0);
        this.suspicionText.setOrigin(0.5);

        // Stamina bar
        this.staminaBg = this.scene.add.rectangle(width - 150, 70, 200, 20, 0x333333);
        this.staminaBg.setScrollFactor(0);
        this.staminaBg.setOrigin(0.5);

        this.staminaBar = this.scene.add.rectangle(width - 150, 70, 190, 14, 0x3498db);
        this.staminaBar.setScrollFactor(0);
        this.staminaBar.setOrigin(0.5);

        // Objectives panel
        this.objectivesText = this.scene.add.text(20, 20, 'Objectives:', {
            font: 'bold 16px Arial',
            fill: '#333333'
        });
        this.objectivesText.setScrollFactor(0);

        this.objectivesList = this.scene.add.text(20, 45, '', {
            font: '14px Arial',
            fill: '#666666',
            lineSpacing: 5
        });
        this.objectivesList.setScrollFactor(0);

        // Interaction prompt
        this.interactionPrompt = this.scene.add.text(width / 2, 500, '', {
            font: 'bold 18px Arial',
            fill: '#ffffff',
            backgroundColor: '#000000',
            padding: { x: 15, y: 10 }
        });
        this.interactionPrompt.setScrollFactor(0);
        this.interactionPrompt.setOrigin(0.5);
        this.interactionPrompt.setVisible(false);

        // Day counter
        this.dayText = this.scene.add.text(width / 2, 20, 'Day 1 - Reception', {
            font: 'bold 20px Arial',
            fill: '#333333'
        });
        this.dayText.setScrollFactor(0);
        this.dayText.setOrigin(0.5);
    }

    updateSuspicion(level) {
        const percentage = Math.round(level);
        this.suspicionText.setText(`Suspicion: ${percentage}%`);

        // Update bar color based on level
        let color;
        if (percentage < 30) {
            color = 0x2ecc71; // Green
        } else if (percentage < 60) {
            color = 0xf39c12; // Yellow
        } else {
            color = 0xe74c3c; // Red
        }

        this.suspicionBar.setFillStyle(color);

        // Update bar width
        const maxWidth = 190;
        const width = (percentage / 100) * maxWidth;
        this.suspicionBar.setSize(Math.max(0, width), 20);
    }

    updateStamina(current, max) {
        const percentage = (current / max) * 100;
        const maxWidth = 190;
        const width = (percentage / 100) * maxWidth;
        this.staminaBar.setSize(Math.max(0, width), 14);

        // Change color when stamina is low
        if (percentage < 30) {
            this.staminaBar.setFillStyle(0xe74c3c);
        } else {
            this.staminaBar.setFillStyle(0x3498db);
        }
    }

    updateObjectives(objectives) {
        let text = '';
        for (let obj of objectives) {
            const checkbox = obj.completed ? '☑' : '☐';
            const style = obj.completed ? '[DONE]' : '';
            text += `${checkbox} ${obj.description} ${style}\n`;
        }
        this.objectivesList.setText(text);
    }

    showInteractionPrompt(text) {
        this.interactionPrompt.setText(text);
        this.interactionPrompt.setVisible(true);
    }

    hideInteractionPrompt() {
        this.interactionPrompt.setVisible(false);
    }

    showNotification(message, duration = 3000) {
        const width = this.scene.cameras.main.width;
        const notification = this.scene.add.text(width / 2, 100, message, {
            font: 'bold 18px Arial',
            fill: '#ffffff',
            backgroundColor: '#2ecc71',
            padding: { x: 20, y: 15 }
        });
        notification.setScrollFactor(0);
        notification.setOrigin(0.5);

        this.scene.tweens.add({
            targets: notification,
            alpha: 0,
            y: 50,
            duration: duration,
            ease: 'Power2',
            onComplete: () => {
                notification.destroy();
            }
        });
    }
}
