import Phaser from 'phaser';
import BootScene from './core/BootScene.js';
import MenuScene from './core/MenuScene.js';
import Level1Scene from './levels/Level1Scene.js';

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    parent: 'game-container',
    backgroundColor: '#e8f4f8',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 1200 },
            debug: false
        }
    },
    scene: [BootScene, MenuScene, Level1Scene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    pixelArt: true
};

const game = new Phaser.Game(config);
