const starsCanvas = document.getElementById('stars-canvas');
const starsCtx = starsCanvas.getContext('2d');
let sWidth, sHeight, stars = [], shootingStars = [];
function resizeStarsCanvas() { sWidth = starsCanvas.width = window.innerWidth; sHeight = starsCanvas.height = window.innerHeight; }
window.addEventListener('resize', resizeStarsCanvas);
resizeStarsCanvas();
class Star {
    constructor() { this.x = Math.random() * sWidth; this.y = Math.random() * sHeight; this.size = Math.random() * 1.5; this.alpha = Math.random(); this.speed = Math.random() * 0.005 + 0.002; }
    draw() { this.alpha += this.speed; if (this.alpha > 1 || this.alpha < 0) this.speed = -this.speed; starsCtx.fillStyle = `rgba(255, 255, 255, ${Math.abs(this.alpha)})`; starsCtx.beginPath(); starsCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2); starsCtx.fill(); }
}
class ShootingStar {
    constructor() { this.reset(); }
    reset() { this.x = Math.random() * sWidth; this.y = 0; this.len = Math.random() * 80 + 50; this.speed = Math.random() * 10 + 6; this.size = Math.random() * 1 + 0.1; this.active = false; }
    update() { if (!this.active) { if (Math.random() < 0.005) this.active = true; return; } this.x -= this.speed; this.y += this.speed; if (this.x < 0 || this.y > sHeight) this.reset(); }
    draw() { if (!this.active) return; starsCtx.strokeStyle = 'rgba(0, 210, 255, 0.6)'; starsCtx.lineWidth = this.size; starsCtx.beginPath(); starsCtx.moveTo(this.x, this.y); starsCtx.lineTo(this.x + this.len, this.y - this.len); starsCtx.stroke(); }
}
for (let i = 0; i < 120; i++) stars.push(new Star());
for (let i = 0; i < 2; i++) shootingStars.push(new ShootingStar());
function animateSpace() { starsCtx.clearRect(0, 0, sWidth, sHeight); stars.forEach(star => star.draw()); shootingStars.forEach(sStar => { sStar.update(); sStar.draw(); }); requestAnimationFrame(animateSpace); }
animateSpace();
