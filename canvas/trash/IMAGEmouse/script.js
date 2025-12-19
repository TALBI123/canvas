const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const w = (canvas.width = 300);
const h = (canvas.height = 400);
const COL = 20;
const ROW = 30;
let count = 0;
let isRunning = false;
document.querySelector(".realod").addEventListener("click", (e) => {
  location.reload();
});
class Cell {
  constructor(effect, x, y) {
    this.effect = effect;
    this.x = x;
    this.y = y;
    this.width = this.effect.cellWidth;
    this.height = this.effect.celHeight;
    this.img = document.querySelector(".img");
    this.beginImgX = (this.x / this.effect.width) * this.img.width;
    this.beginImgY = (this.y / this.effect.height) * this.img.height;
    this.heiPartImg = this.img.height / ROW;
    this.widPartImg = this.img.width / COL;
  }
  draw(context) {
    context.drawImage(
      this.img,
      this.beginImgX + (this.slideX || 0),
      this.beginImgY + (this.slideY || 0),
      this.widPartImg,
      this.heiPartImg,
      this.x,
      this.y,
      this.width,
      this.height
    );
    // context.strokeRect(this.x, this.y, this.width, this.height);
  }
  update() {
    this.slideX = Math.random() *13;
    this.slideY = Math.random() * 10;
  }
}
class Effect {
  constructor(canva) {
    this.canva = canva;
    this.width = this.canva.width;
    this.height = this.canva.height;
    this.cellWidth = this.width / COL;
    this.celHeight = this.height / ROW;
    this.creatGrid = [];
    this.creatCells();
    this.render(ctx);
  }
  creatCells() {
    for (let i = 0; i < this.height; i += this.celHeight) {
      for (let j = 0; j < this.width; j += this.cellWidth)
        this.creatGrid.push(new Cell(this, j, i));
    }
  }
  render(context) {
    this.creatGrid.forEach((cell, i) => {
      setTimeout(() => {
        cell.draw(context);
        // cell.update();
      }, 10*i);
    });
  }
  newUpdate() {
    // this.creatGrid.forEach((cell) => {
    //   setTimeout(() => {
    //     console.log('slide x',cell.slideX);
    //   },10);
    // });
  }
}
const $effect = new Effect(canvas);
// function animation() {
//   $effect.render(ctx);
//   requestAnimationFrame(animation);
// }
// animation();