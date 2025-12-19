const canvas = document.querySelector("canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
class Particule {
  constructor(spider, x, y, size, color) {
    this.spider = spider;
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
  }
  draw() {
    this.spider.ctx.beginPath();
    this.spider.ctx.fillStyle = this.color;
    this.spider.ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    this.spider.ctx.fill();
  }
}
class Spider {
  constructor(
    canvas,
    {
      numOfParticules = 100,
      sizeOFParticules = 3,
      colors = ["tomato", "azure"],
      mouseRadius = 100,
    } = {}
  ) {
    if (!canvas) throw new Error("canvas element is required");
    if (numOfParticules <= 0 || sizeOFParticules <= 0)
      throw new Error(
        "numOfParticules or sizeOFParticules must be positive number"
      );
    this.canvas = canvas;
    this.size = sizeOFParticules;
    this.colors = [...colors];
    this.numOfParticules = numOfParticules;
    this.ctx = this.canvas.getContext("2d");
    this.rect = this.canvas.getBoundingClientRect();
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.particules = [];
    this.creatParticules();
    this.mouse = {
      x: undefined,
      y: undefined,
      radius: mouseRadius,
    };
    this.canvas.addEventListener("mousemove", ({ clientX, clientY }) => {
      this.mouse.x = clientX - this.rect.left;
      this.mouse.y = clientY - this.rect.top;
      console.log(this.mouse);
      this.connect();
    });
    this.canvas.addEventListener("mouseleave", () => {
      this.mouse.x = undefined;
      this.mouse.y = undefined;
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.render();
    });
  }
  creatParticules() {
    for (let i = 0; i < this.numOfParticules; i++) {
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      this.particules.push(
        new Particule(
          this,
          x,
          y,
          this.size,
          this.colors[Math.floor(Math.random() * this.colors.length)]
        )
      );
    }
  }
  connect() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    for (let i = 0; i < this.numOfParticules; i++) {
      const dx = this.mouse.x - this.particules[i].x;
      const dy = this.mouse.y - this.particules[i].y;
      const distance = Math.hypot(dx, dy);
      this.particules[i].draw();
      if (distance < this.mouse.radius) {
        this.ctx.beginPath();
        this.ctx.strokeStyle = this.particules[i].color;
        this.ctx.moveTo(this.mouse.x, this.mouse.y);
        this.ctx.lineTo(this.particules[i].x, this.particules[i].y);
        this.ctx.stroke();
      }
    }
  }
  render() {
    this.particules.forEach((particule) => particule.draw());
  }
}
const spider = new Spider(canvas);
spider.render();
