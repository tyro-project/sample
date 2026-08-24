/**
 * js/animations/particles.js
 * Lightweight floating particle canvas for the hero background.
 */
class ParticleSystem {
  constructor(container) {
    this.container = container;
    this.canvas    = document.createElement('canvas');
    this.ctx       = this.canvas.getContext('2d');
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    this.container.appendChild(this.canvas);
    this.particles = [];
    this.raf       = null;
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
  }

  resize() {
    this.canvas.width  = this.container.offsetWidth;
    this.canvas.height = this.container.offsetHeight;
    this.createParticles();
  }

  createParticles() {
    const count = Math.floor((this.canvas.width * this.canvas.height) / 18000);
    this.particles = Array.from({ length: count }, () => ({
      x:  Math.random() * this.canvas.width,
      y:  Math.random() * this.canvas.height,
      r:  Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));
  }

  draw() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(108,99,255,${p.alpha})`;
      ctx.fill();
    });
  }

  start() {
    const loop = () => { this.draw(); this.raf = requestAnimationFrame(loop); };
    loop();
    return this;
  }

  stop() { cancelAnimationFrame(this.raf); }
}

window.ParticleSystem = ParticleSystem;
