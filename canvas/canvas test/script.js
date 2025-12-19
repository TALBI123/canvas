const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const numberOfParticles = 320;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let isAnimating = false;
let arrParticles = [];
class Particle {
  constructor(x, y, color, velocity) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.velocity = velocity;
    this.alpha = 1;
    this.gravity = 0.09;
    this.friction = 0.99;
  }
  draw() {
    ctx.beginPath();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, 3, 0, 2 * Math.PI);
    ctx.fill();
  }
  update() {
    this.velocity.y += this.gravity * this.friction;
    this.velocity.x *= this.friction;
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.alpha -= 0.003;
    this.draw();
  }
}
document
  .querySelector(".btn")
  .addEventListener("click", ({ clientX, clientY }) => {
    const angle = (2 * Math.PI) / numberOfParticles;
    for (let i = 0; i < numberOfParticles; i++) {
      const speed = Math.random() * 3 + 1;
      arrParticles.push(
        new Particle(
          Math.random() * canvas.width,
          Math.random() * canvas.height,
          `hsl(${Math.random() * 360},50%,50%)`,
          {
            x: speed * Math.cos(angle * i),
            y: speed * Math.sin(angle * i),
          }
        )
      );
    }
    if (!isAnimating) animate();
  });
const animate = () => {
  isAnimating = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  arrParticles = arrParticles.filter((elm) => {
    elm.update();
    return elm.alpha > 0;
  });
  console.log("are worikng");
  if (arrParticles.length > 0) requestAnimationFrame(animate);
  else isAnimating = false;
};
