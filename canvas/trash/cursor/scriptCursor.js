const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const w = (canvas.width = window.innerWidth);
const h = (canvas.height = window.innerHeight);
let number = 5;
let angle = 0;
ctx.fillStyle = "tomato";
ctx.shadowOffsetX = 2;
ctx.shadowOffsetY = 2;
let rand = (value) => ~~(Math.random() * value);
function drawShapes(x, y, radius, n, inset) {
    ctx.beginPath();
    ctx.save();     
    ctx.translate(x, y);
    for(let i = 0; i < n; i++) {
        ctx.lineTo(0, -radius);
        ctx.rotate(Math.PI / n);
        ctx.lineTo(0, -radius * inset);
        ctx.rotate(Math.PI / n);
    }
    ctx.fill();
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
}
window.addEventListener("mousemove", (e) => {
    ctx.beginPath();
    ctx.save();
    ctx.translate(e.x,e.y);
    angle+=.2;
    ctx.rotate(angle); 
    drawShapes(0, 0, 30, number, .5);
    ctx.restore();
});