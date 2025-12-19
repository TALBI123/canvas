const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const numParticules = 100;
let distanceB = 20; //dsitance between particules
let Particules = [];
let mouse = {
  x: 0,
  y: 0,
  RADIUS: 100,
};
let Colors = ["azure", "tomato", "#4070f4"];
let newX, newY, size;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
class Particule {
  constructor(x, y, size, color) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }
}
let rand = (value) => ~~(Math.random() * value);
function isOverLapping(newX, newY, size) {
  for (let i = 0; i < Particules.length; i++) {
    let dx = Particules[i].x - newX;
    let dy = Particules[i].y - newY;
    let distance = Math.hypot(dx, dy);
    if (distance < distanceB + 2 * size) return true;
  }
  return false;
}
function creatElementns() {
  for (let i = 0; i < numParticules; i++) {
    do {
      size = 3;
      newX = rand(canvas.width - 2 * size) + size;
      newY = rand(canvas.height - 2 * size) + size;
    } while (isOverLapping(newX, newY, size));
    Particules.push(
      new Particule(newX, newY, size, Colors[rand(Colors.length)])
    );
  }
}
function drawElments() {
  Particules.forEach((elm) => elm.draw());
}
function connect() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawElments();
  Particules.forEach((elm, index) => {
    let dx = elm.x - mouse.x;
    let dy = elm.y - mouse.y;
    let distance = Math.hypot(dx, dy);
    if (distance < mouse.RADIUS) {
      ctx.beginPath();
      ctx.strokeStyle = elm.color;
      ctx.lineWidth = 2;
      ctx.moveTo(mouse.x, mouse.y);
      ctx.lineTo(elm.x, elm.y);
      ctx.stroke();
    }
  });
}
creatElementns();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  Particules.length = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  creatElementns();
  drawElments();
});
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
function animation() {
  connect();
  requestAnimationFrame(animation);
}
animation();