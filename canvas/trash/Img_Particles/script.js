const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const img = document.querySelector("img");
const rectImg = img.getBoundingClientRect();
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
class Particle {
  constructor(effect, x, y, color) {
    this.effect = effect;
    this.x = Math.random() * this.effect.width;
    this.y = Math.random() * this.effect.height;
    this.originX = x;
    this.originY = y;
    this.color = color;
    this.size = this.effect.gap - .02;
    this.dx = 0;
    this.dy = 0;
    this.vx = 0;
    this.vy = 0;
    this.force = 0;
    this.angle = 0;
    this.friction = Math.random() * .7 + .27;
    this.distance = 0;
    this.ease = Math.random() * .08 + .026;
  }
  draw() {
    this.effect.context.fillStyle = this.color;
    this.effect.context.fillRect(this.x,this.y,this.size,this.size);
  }
  update(){
    this.dx = this.effect.mouse.x - this.x;
    this.dy = this.effect.mouse.y - this.y;
    this.distance = Math.hypot(this.dx,this.dy);
    this.force = -this.effect.mouse.RADIUS / this.distance;
    if(-this.force>1){
      this.angle = Math.atan2(this.dy,this.dx);
      this.vx += this.force * Math.cos(this.angle);
      this.vy += this.force * Math.sin(this.angle);
    }
    this.x += (this.vx *= this.friction ) + (this.originX - this.x) * this.ease;
    this.y += (this.vx *=this.friction ) + (this.originY - this.y) * this.ease;
  }
}
class Effect  {
  constructor(context, width, height) {
    this.context = context;
    this.width = width;
    this.height = height;
    this.Particles = [];
    this.gap = 5;
    this.mouse = {
      RADIUS:150,
      x:0,
      y:0
    };
    window.addEventListener('mousemove',(event) => {
      this.mouse.x = event.x;
      this.mouse.y = event.y;
    });
  }
  convertImgTopPixel() {
    const pixels = this.context.getImageData(
      0,
      0,
      this.width,
      this.height
    ).data;
    for (let y = 0; y < this.height; y += this.gap) {
      for (let x = 0; x < this.width; x += this.gap) {
        const index = (y * this.width + x) * 4;
        const alpha = pixels[index + 3];
        if(alpha>0){
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const color = `rgb(${red},${green},${blue})`;
          this.Particles.push(new Particle(this,x,y,color));
        }
      }
    }
  }
  render() {
    this.Particles.forEach(elm => {
      elm.update();
      elm.draw();
    });
  }
}
const effect = new Effect(ctx, canvas.width, canvas.height);
img.onload = () => {
  const imgWidth = 550;
  const imgHeight = 550;
  const imgX = (canvas.width - imgWidth) / 2;
  const imgY = (canvas.height - imgHeight) / 2;
  ctx.drawImage(img, imgX, imgY, imgWidth, imgHeight);
  effect.convertImgTopPixel();
  function animation(){
    ctx.clearRect(0,0,canvas.width,canvas.height)
    effect.render();
    requestAnimationFrame(animation);
  }
  animation();
};
const str ='Hello';
console.log(str.split(''));