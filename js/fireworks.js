/**
 * SkyCanvasEngine — DPI-scaled Canvas 2D engine with physics fireworks
 * (chrysanthemum, willow, ring, sparkle), warm embers, and floating sky lanterns.
 */

const PALETTES = {
  imperial: ['#f3d896', '#d8b064', '#e05a33', '#c8232c', '#fff3d6'],
  gold: ['#fff6d8', '#f0cf80', '#d8b064', '#b8893a'],
  cinnabar: ['#ffe3c2', '#e85d38', '#c8232c', '#9e1920'],
  jade: ['#e4fff4', '#6ec4ad', '#f0cf80', '#2e7d6b']
};

const PATTERNS = ['chrysanthemum', 'willow', 'ring', 'sparkle'];

export class SkyCanvasEngine {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ onBurst?: (intensity: number) => void }} callbacks
   */
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.onBurst = callbacks.onBurst || (() => {});

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.rockets = [];
    this.particles = [];
    this.lanterns = [];
    this.embers = [];
    this.maxParticles = 450;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.running = false;
    this.lastTime = 0;
    this.autoTimer = 0;
    this.finaleTimer = null;
    this.rafId = null;

    if (this.ctx) {
      this._resize();
      this._seedAmbient();
      this._bindEvents();
      this.start();
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._resize(), { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.running = false;
        if (this.rafId) cancelAnimationFrame(this.rafId);
      } else {
        this.lastTime = performance.now();
        this.start();
      }
    });
  }

  _resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  _seedAmbient() {
    const emberCount = this.reducedMotion ? 8 : 26;
    const lanternCount = this.reducedMotion ? 4 : 9;

    this.embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: 0.9 + Math.random() * 1.9,
      vy: 8 + Math.random() * 18,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.34
    }));

    this.lanterns = Array.from({ length: lanternCount }, () => this._createBgLantern(false));
  }

  _createBgLantern(fromBottom = true, colorHex = null) {
    const scale = 0.55 + Math.random() * 0.65;
    return {
      x: Math.random() * this.width,
      y: fromBottom ? this.height + 40 + Math.random() * 120 : Math.random() * this.height,
      vy: 11 + Math.random() * 16,
      vxAmp: 8 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      scale,
      color: colorHex || (Math.random() > 0.25 ? 'hsl(35, 86%, 58%)' : 'hsl(12, 78%, 50%)'),
      alpha: fromBottom ? 0.65 : 0.18 + Math.random() * 0.25,
      celebratory: Boolean(colorHex)
    };
  }

  start() {
    if (this.running || !this.ctx) return;
    this.running = true;
    this.lastTime = performance.now();
    const tick = (now) => {
      if (!this.running) return;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this._update(dt, now);
      this._render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  /**
   * Launches a physics firework rocket toward (x, y).
   */
  launchRocketAt(targetX, targetY, options = {}) {
    if (!this.ctx) return;
    const clampedX = Math.max(40, Math.min(this.width - 40, targetX));
    const clampedY = Math.max(50, Math.min(this.height * 0.72, targetY));
    const startX = clampedX + (Math.random() - 0.5) * 90;
    const startY = this.height + 16;

    const paletteKeys = Object.keys(PALETTES);
    const chosenPalette = options.palette
      ? PALETTES[options.palette] || PALETTES.imperial
      : PALETTES[paletteKeys[Math.floor(Math.random() * paletteKeys.length)]];

    const pattern = options.pattern || PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    const travelTime = 0.55 + Math.random() * 0.25;

    this.rockets.push({
      x: startX,
      y: startY,
      vx: (clampedX - startX) / travelTime,
      vy: (clampedY - startY) / travelTime,
      targetY: clampedY,
      color: chosenPalette[0],
      palette: chosenPalette,
      pattern,
      intensity: options.intensity || 0.75,
      trail: [],
      elapsed: 0,
      duration: travelTime
    });
  }

  /**
   * Triggers a choreographed Grand Finale salvo across the sky.
   */
  triggerGrandFinale(durationMs = 5500) {
    if (!this.ctx) return;
    if (this.finaleTimer) {
      clearInterval(this.finaleTimer);
      this.finaleTimer = null;
    }

    const bursts = this.reducedMotion ? 5 : 16;
    const interval = Math.max(180, Math.floor(durationMs / bursts));
    let fired = 0;

    // Opening trio
    this.launchRocketAt(this.width * 0.28, this.height * 0.28, { palette: 'gold', pattern: 'chrysanthemum', intensity: 1 });
    this.launchRocketAt(this.width * 0.72, this.height * 0.25, { palette: 'cinnabar', pattern: 'willow', intensity: 1 });
    this.launchRocketAt(this.width * 0.5, this.height * 0.19, { palette: 'imperial', pattern: 'ring', intensity: 1.15 });

    this.finaleTimer = setInterval(() => {
      fired += 1;
      const x = this.width * (0.14 + Math.random() * 0.72);
      const y = this.height * (0.14 + Math.random() * 0.36);
      this.launchRocketAt(x, y, {
        intensity: fired % 4 === 0 ? 1.1 : 0.85,
        palette: fired % 5 === 0 ? 'jade' : fired % 2 === 0 ? 'gold' : 'imperial'
      });

      if (fired >= bursts) {
        clearInterval(this.finaleTimer);
        this.finaleTimer = null;
      }
    }, interval);
  }

  /**
   * Releases an extra luminous celebration sky lantern across the main backdrop.
   */
  spawnCelebrationLantern(colorHex = 'hsl(38, 86%, 62%)') {
    if (!this.ctx) return;
    this.lanterns.push(this._createBgLantern(true, colorHex));
    if (this.lanterns.length > 18) {
      this.lanterns.shift();
    }
  }

  _explode(rocket) {
    const roomLeft = this.maxParticles - this.particles.length;
    if (roomLeft <= 8) return;

    const baseCount = this.reducedMotion ? 26 : 58;
    const count = Math.min(roomLeft, Math.floor(baseCount * rocket.intensity));
    const { x, y, palette, pattern } = rocket;

    this.onBurst(rocket.intensity);

    for (let i = 0; i < count; i += 1) {
      const ratio = i / count;
      let angle = Math.random() * Math.PI * 2;
      let speed = 60 + Math.random() * 190 * rocket.intensity;
      let drag = 0.965;
      let gravity = 92;
      let life = 1.05 + Math.random() * 0.65;

      if (pattern === 'ring') {
        angle = ratio * Math.PI * 2;
        speed = 148 * rocket.intensity + (Math.random() - 0.5) * 18;
        drag = 0.96;
        gravity = 55;
      } else if (pattern === 'willow') {
        angle = ratio * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        speed = 80 + Math.random() * 115 * rocket.intensity;
        drag = 0.945;
        gravity = 135;
        life = 1.45 + Math.random() * 0.7;
      } else if (pattern === 'chrysanthemum') {
        angle = ratio * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
        speed = 115 + Math.random() * 95 * rocket.intensity;
      }

      const color = palette[Math.floor(Math.random() * palette.length)];
      this.particles.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        drag,
        gravity,
        age: 0,
        life,
        size: pattern === 'sparkle' ? 1.5 + Math.random() * 2.1 : 1.7 + Math.random() * 1.4,
        twinkle: pattern === 'sparkle' || Math.random() > 0.78
      });
    }
  }

  _update(dt, now) {
    // Occasional serene ambient fireworks
    if (!this.reducedMotion) {
      this.autoTimer += dt;
      if (this.autoTimer > 3.6 + Math.random() * 2.6 && this.rockets.length < 3) {
        this.autoTimer = 0;
        const x = this.width * (0.12 + Math.random() * 0.76);
        const y = this.height * (0.12 + Math.random() * 0.34);
        this.launchRocketAt(x, y, { intensity: 0.65 });
      }
    }

    // Update rockets
    for (let i = this.rockets.length - 1; i >= 0; i -= 1) {
      const r = this.rockets[i];
      r.elapsed += dt;
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 7) r.trail.shift();

      r.x += r.vx * dt;
      r.y += r.vy * dt;

      if (r.elapsed >= r.duration || r.y <= r.targetY) {
        this._explode(r);
        this.rockets.splice(i, 1);
      }
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.particles.splice(i, 1);
        continue;
      }
      p.px = p.x;
      p.py = p.y;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy *= damp;
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    // Update ambient embers
    const t = now * 0.001;
    for (const e of this.embers) {
      e.y -= e.vy * dt;
      e.x += Math.sin(t + e.driftPhase) * 9 * dt;
      if (e.y < -10) {
        e.y = this.height + 10;
        e.x = Math.random() * this.width;
      }
    }

    // Update background sky lanterns
    for (let i = this.lanterns.length - 1; i >= 0; i -= 1) {
      const l = this.lanterns[i];
      l.y -= l.vy * dt;
      l.x += Math.sin(t * 0.55 + l.phase) * l.vxAmp * dt;
      if (l.y < -60) {
        if (l.celebratory && this.lanterns.length > 9) {
          this.lanterns.splice(i, 1);
        } else {
          l.y = this.height + 50;
          l.x = Math.random() * this.width;
          l.celebratory = false;
        }
      }
    }
  }

  _render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Draw background sky lanterns softly
    for (const l of this.lanterns) {
      const w = 16 * l.scale;
      const h = 21 * l.scale;
      ctx.save();
      ctx.globalAlpha = l.alpha;

      const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, w * 2.4);
      glow.addColorStop(0, l.color);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(l.x, l.y, w * 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.roundRect(l.x - w / 2, l.y - h / 2, w, h, [w * 0.4, w * 0.4, w * 0.2, w * 0.2]);
      ctx.fill();

      ctx.fillStyle = '#fff6d6';
      ctx.beginPath();
      ctx.arc(l.x, l.y + h * 0.16, w * 0.18, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // Draw ambient warm embers
    for (const e of this.embers) {
      ctx.save();
      ctx.globalAlpha = e.alpha;
      ctx.fillStyle = '#e8c47a';
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw rising rockets
    for (const r of this.rockets) {
      ctx.save();
      if (r.trail.length > 1) {
        ctx.strokeStyle = 'rgba(243, 216, 150, 0.52)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(r.trail[0].x, r.trail[0].y);
        for (let i = 1; i < r.trail.length; i += 1) {
          ctx.lineTo(r.trail[i].x, r.trail[i].y);
        }
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
      }
      ctx.fillStyle = '#fff4d4';
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw burst particles with additive blending
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.particles) {
      const progress = p.age / p.life;
      let alpha = 1 - progress;
      if (p.twinkle && Math.random() > 0.55) {
        alpha *= 0.35;
      }
      ctx.globalAlpha = Math.max(0, alpha * 0.92);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    ctx.restore();
  }
}
