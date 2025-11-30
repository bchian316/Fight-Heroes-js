import Phaser from "phaser";

console.log("Phaser 4 is running!");

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: {
    preload,
    create,
    update
  }
};

new Phaser.Game(config);

function preload() {
  this.load.image("logo", "logo.png");
}

function create() {
  this.add.text(100, 100, "Hello Phaser 4!", { font: "32px Arial" });
}

function update() {
  // Runs every frame
}

