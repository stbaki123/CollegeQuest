/* ====== PARTICLES.JS — Canvas-based background star/particle system ====== */

const ParticleSystem = (() => {
  let canvas, ctx;
  let particles = [];
  let animId;
  const CONFIG = {
    count: 60,
    maxSize: 2.5,
    minSize: 0.5,
    speed: 0.15,
    colors: [
      'rgba(139, 92, 246, 0.6)',
      'rgba(139, 92, 246, 0.3)',
      'rgba(59, 130, 246, 0.4)',
      'rgba(59, 130, 246, 0.2)',
      'rgba(251, 191, 36, 0.3)',
      'rgba(241, 245, 249, 0.15)',
      'rgba(241, 245, 249, 0.08)',
    ],
    glowChance: 0.15,
  };

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = CONFIG.minSize + Math.random() * (CONFIG.maxSize - CONFIG.minSize);
      this.speedX = (Math.random() - 0.5) * CONFIG.speed;
      this.speedY = (Math.random() - 0.5) * CONFIG.speed;
      this.color = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
      this.opacity = 0.3 + Math.random() * 0.7;
      this.pulseSpeed = 0.005 + Math.random() * 0.015;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.glow = Math.random() < CONFIG.glowChance;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulsePhase += this.pulseSpeed;
      const pulseFactor = 0.5 + 0.5 * Math.sin(this.pulsePhase);
      this.currentOpacity = this.opacity * pulseFactor;
      if (this.x < -10 || this.x > canvas.width + 10 ||
          this.y < -10 || this.y > canvas.height + 10) {
        this.reset();
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) { this.x = -5; this.y = Math.random() * canvas.height; }
        else if (edge === 1) { this.x = canvas.width + 5; this.y = Math.random() * canvas.height; }
        else if (edge === 2) { this.y = -5; this.x = Math.random() * canvas.width; }
        else { this.y = canvas.height + 5; this.x = Math.random() * canvas.width; }
      }
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.currentOpacity;
      if (this.glow) {
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
      }
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function init() {
    canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < CONFIG.count; i++) {
      particles.push(new Particle());
    }
    animate();
  }

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animId = requestAnimationFrame(animate);
  }

  return { init };
})();
