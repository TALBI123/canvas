const container = document.querySelector(".container");
const canvas = document.createElement("canvas");
const input = document.querySelector("input");
const btn = document.querySelector("button");
const h4 = document.querySelector("h4");
const ctx = canvas.getContext("2d");
const w = (canvas.width = window.innerWidth);
const h = (canvas.height = window.innerHeight);
const size = 10;
let positionX = w / 2 - size;
let positionY = h / 2 - size;
let number = 0;
let value;
ctx.globalCompositeOperation = "destination-over";
let rand = () => ~~(Math.random() * 257);
btn.addEventListener("click", () => {
  if (input.value == "" || isNaN(+input.value)) {
    h4.textContent = "wata da5al ra9am ola ranjma3ha m3ak";
    return;
  }
  container.remove();
  document.body.prepend(canvas);
  value = +input.value;
  console.log(value);
  animation();
});
function drawFlower() {
  let angle = number++;
  if (angle === 0) return;
  positionX += value * Math.sqrt(number) * Math.sin(angle);
  positionY += value * Math.sqrt(number) * Math.cos(angle);
  ctx.beginPath();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "azure";
  ctx.fillStyle = "hsl(" + number + ",100%,50% )";
  ctx.arc(positionX, positionY, size, 0, 2 * Math.PI);
  ctx.fill();
  ctx.stroke();
}
function animation() {
  if (positionX > w - 100 || positionY > h - 100) return;
  drawFlower();
  requestAnimationFrame(animation);
}
