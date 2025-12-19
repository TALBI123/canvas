const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const ROW = 25;
const COL = 25;
let running = false;
canvas.width = 280;
canvas.height = 400;
class Cell {
  constructor(effect, x, y) {
    this.img = document.querySelector(".img");
    this.effect = effect;
    this.x = x;
    this.y = y;
    this.width = this.effect.cellWidth;
    this.height = this.effect.cellHeight;
    this.cellImgX = (this.x / this.effect.width) * this.img.width;
    this.cellImgY = (this.y / this.effect.height) * this.img.height;
    this.hcellImg = this.img.height / COL;
    this.wcellImg = this.img.width / ROW;
  }
  drawCell(context) {
    context.drawImage(
      this.img,
      this.cellImgX,
      this.cellImgY + (this.slideX || 0),
      this.wcellImg + (this.slideY || 0),
      this.hcellImg,
      this.x,
      this.y,
      this.width,
      this.height
    );
    // context.strokeRect(this.x, this.y, this.width, this.height);
  }
  update() {
    this.slideX = Math.random() * 15;
    this.slideY = Math.random() * 15;
  }
}
class Effect {
  constructor(canva) {
    this.canva = canva;
    this.width = this.canva.width;
    this.height = this.canva.height;
    this.cellHeight = this.canva.height / ROW;
    this.cellWidth = this.canva.width / COL;
    this.cellGrid = [];
    this.creatCells();
    this.render(ctx);
  }
  creatCells() {
    for (let j = 0; j < this.height; j += this.cellHeight) {
      for (let i = 0; i < this.width; i += this.cellWidth)
        this.cellGrid.push(new Cell(this, i, j));
    }
  }
  render(context) {
    this.cellGrid.forEach((cell, index) => {
      setTimeout(() => {
        cell.drawCell(context);
        if (ROW * COL === index) running = true;
      }, 1 * index);
    });
  }
  newUpdate() {
    this.cellGrid.forEach((cell) => {
      cell.update();
    });
  }
}
let $effect = new Effect(canvas);
function animation() {
  if(running)
  $effect.newUpdate();
  $effect.render(ctx);
  requestAnimationFrame(animation);
}
animation();