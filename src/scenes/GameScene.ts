import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
    private player!: Phaser.GameObjects.Container;
    private readonly playerSpeed: number = 200;
    private readonly playerWidth: number = 16;
    private readonly playerHeight: number = 24;

    private keyA!: Phaser.Input.Keyboard.Key;
    private keyD!: Phaser.Input.Keyboard.Key;

    constructor() {
        super("GameScene");
    }

    create(): void {
        console.log("GameScene initialized");

        this.player = this.add.container(this.scale.width / 2, this.scale.height / 2);

        const body = this.add.rectangle(0, 0, this.playerWidth, this.playerHeight, 0xF4F7FF);

        const leftEye = this.add.rectangle(-3, -3, 2, 4, 0x0B1020);
        const rightEye = this.add.rectangle(3, -3, 2, 4, 0x0B1020);

        this.player.add([body, leftEye, rightEye]);

        const keyboard = this.input.keyboard;

        if (!keyboard) {
            throw new Error("Keyboard input is not available.");
        }

        this.keyA = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    }

    override update(_time: number, delta: number): void {
        const distance = this.playerSpeed * (delta / 1000);

        if (this.keyA.isDown) {
            this.player.x -= distance;
        }

        if (this.keyD.isDown) {
            this.player.x += distance;
        }

        const halfWidth = this.playerWidth / 2;

        this.player.x = Phaser.Math.Clamp(this.player.x, halfWidth, this.scale.width - halfWidth);
    }
};
