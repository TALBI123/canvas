const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const w = (canvas.width = window.innerWidth);
const h = (canvas.height = window.innerHeight);
const numberOfParticules = 300;
let Particules = [];
class Particule {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * 5*h/6;
    this.velocity = Math.random() + 2;
    this.size = Math.random() * 2 + 1;
    this.alpha = Math.random();
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = "azure";
    ctx.globalAlpha = this.alpha;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }
  update() {
    this.y += this.velocity
    if (this.y >= h) {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
    }
  }
}
const creatParticules = () => {
  for (let i = 0; i < numberOfParticules; i++) Particules.push(new Particule());
};
creatParticules();
function animation() {
  ctx.clearRect(0, 0, w, h);
  Particules.forEach((particule) => {
      particule.draw();
      particule.update();
    });
    requestAnimationFrame(animation);
}
animation();