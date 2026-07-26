const rainCanvas = document.getElementById('rain-canvas');
const rainCtx = rainCanvas.getContext('2d');
let width, height, raindrops = [];
function resizeRainCanvas() { width = rainCanvas.width = window.innerWidth; height = rainCanvas.height = window.innerHeight; }
window.addEventListener('resize', resizeRainCanvas);
resizeRainCanvas();
class Raindrop {
    constructor() { this.reset(); }
    reset() { this.x = Math.random() * width; this.y = Math.random() * -height; this.length = Math.random() * 20 + 10; this.speed = Math.random() * 10 + 10; this.opacity = Math.random() * 0.2 + 0.1; }
    update() { this.y += this.speed; if (this.y > height) this.reset(); }
    draw() { rainCtx.beginPath(); rainCtx.moveTo(this.x, this.y); rainCtx.lineTo(this.x, this.y + this.length); rainCtx.strokeStyle = `rgba(0, 210, 255, ${this.opacity})`; rainCtx.lineWidth = 1; rainCtx.stroke(); }
}
for (let i = 0; i < 150; i++) raindrops.push(new Raindrop());
function animateRain() { rainCtx.clearRect(0, 0, width, height); raindrops.forEach(drop => { drop.update(); drop.draw(); }); requestAnimationFrame(animateRain); }
animateRain();
