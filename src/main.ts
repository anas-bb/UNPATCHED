import Phaser from "phaser";
import GameScene from "./scenes/GameScene";
import "./styles/main.css";

const gameName: string = "UNPATCHED";
const gameVersion: string = "0.1.0";
const gameWidth: number = 640;
const gameHeight: number = 360;
const isDevelopment: boolean = true;

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: gameWidth,
    height: gameHeight,
    parent: "game",
    backgroundColor: "#0B1020",
    title: gameName,
    version: gameVersion,
    banner: isDevelopment,

    pixelArt: true,

    scene: [GameScene],

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

new Phaser.Game(config);
