/* ============================================
   STARS — Subtle Starfield Canvas
   A calm, low-density starfield that keeps the
   cosmic theme without competing with content.
   ============================================ */

class StarField {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.animationId = null;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.config = {
      /* One star per this many px² of viewport */
      areaPerStar: 9000,
      maxStars: 220,
      starMinSize: 0.3,
      starMaxSize: 1.3,
    };

    this.init();
  }

  init() {
    this.resize();
    this.createStars();
    this.bindEvents();
    if (this.reducedMotion) {
      this.draw(0);
    } else {
      this.animate();
    }
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  createStars() {
    const count = Math.min(
      this.config.maxStars,
      Math.round((this.width * this.height) / this.config.areaPerStar)
    );
    this.stars = [];
    for (let i = 0; i < count; i++) {
      const size = Math.random() * (this.config.starMaxSize - this.config.starMinSize) + this.config.starMinSize;
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size,
        /* Smaller stars are fainter, which gives a sense of depth */
        opacity: 0.25 + (size / this.config.starMaxSize) * 0.5,
        twinkleSpeed: Math.random() * 0.0008 + 0.0003,
        twinklePhase: Math.random() * Math.PI * 2,
        tint: Math.random(),
      });
    }
  }

  bindEvents() {
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.resize();
        this.createStars();
        if (this.reducedMotion) this.draw(0);
      }, 150);
    });

    /* Redraw static frame when the theme changes */
    document.addEventListener('themechange', () => {
      if (this.reducedMotion) this.draw(0);
    });
  }

  getPalette() {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    /* Mostly neutral stars, a few in the brand violet and cyan */
    return light
      ? { base: '79, 70, 229', violet: '124, 58, 237', cyan: '8, 145, 178', alpha: 0.35 }
      : { base: '226, 232, 240', violet: '167, 139, 250', cyan: '103, 232, 249', alpha: 1 };
  }

  draw(time) {
    const palette = this.getPalette();
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (const star of this.stars) {
      const twinkle = this.reducedMotion ? 1 : 0.75 + Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.25;
      const rgb = star.tint > 0.9 ? palette.cyan : star.tint > 0.8 ? palette.violet : palette.base;
      this.ctx.fillStyle = `rgba(${rgb}, ${star.opacity * twinkle * palette.alpha})`;
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  animate() {
    this.draw(performance.now());
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

/* Export for use in main.js */
window.StarField = StarField;
