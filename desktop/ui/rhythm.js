export class DesktopRhythm {
  constructor(canvas, reduced) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.reduced = reduced;
    this.mode = 'flow';
    this.paused = false;
    this.destroyed = false;
    this.width = window.innerWidth || 1200;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.pulses = [];
    this.raf = 0;
    this.tick = this.tick.bind(this);
  }

  setMode(mode) {
    const next = mode || 'none';
    if (next === this.mode) return;
    this.mode = next;
    this.clear();
  }

  setPaused(paused) {
    this.paused = !!paused;
    if (this.paused) this.clear();
  }

  resize(width, dpr) {
    this.width = Math.max(0, width);
    this.dpr = Math.min(2, dpr || window.devicePixelRatio || 1);
  }

  hit(x) {
    if (this.destroyed || this.paused || !this.ctx || (this.mode !== 'flow' && this.mode !== 'matrix')) return;
    this.pulses.push({ x, born: performance.now() / 1000, seed: Math.random() * 8 });
    if (this.pulses.length > 64) this.pulses.splice(0, this.pulses.length - 64);
    if (!this.raf) this.tick();
  }

  bands(now, count) {
    return Array.from({ length: count }, (_, i) => {
      const u = (i + 0.5) / count;
      let energy = 0;
      let held = 0;
      for (const p of this.pulses) {
        const age = this.reduced ? 0.045 : now - p.born;
        const tail = Math.max(0, 1 - (age / 1.65) ** 3);
        const attack = 1 - Math.exp(-age * 80);
        const distance = Math.abs(u - (0.06 + p.x * 0.88));
        const local = Math.exp(-((distance / (0.075 + age * 0.045)) ** 2));
        const wave = Math.exp(-(((distance - age * 0.24) / 0.065) ** 2));
        const detail = 0.67 + 0.33 * Math.sin(u * 29 + p.seed * 2.4) ** 2;
        const shape = (0.86 * local + 0.2 * wave + 0.045) * detail;
        energy += shape * attack * Math.exp(-age * 3.9) * tail * tail;
        held += shape * attack * Math.exp(-Math.max(0, age - 0.11) * 2.9) * tail * tail;
      }
      const level = (1 - Math.exp(-energy * 1.8 * 0.805)) * 0.96;
      return { level, peak: Math.max(level, (1 - Math.exp(-held * 1.8 * 0.805)) * 0.96) };
    });
  }

  tick() {
    this.raf = 0;
    if (this.destroyed || this.paused || (this.mode !== 'flow' && this.mode !== 'matrix')) {
      this.clear();
      return;
    }
    const now = performance.now() / 1000;
    this.pulses = this.pulses.filter((p) => now - p.born < 1.65);
    if (!this.pulses.length) {
      this.clear();
      return;
    }
    const width = this.width || window.innerWidth;
    const height = this.mode === 'matrix' ? 28 : 24;
    const dpr = this.dpr;
    this.canvas.style.height = height + 'px';
    if (this.canvas.width !== Math.round(width * dpr) || this.canvas.height !== Math.round(height * dpr)) {
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (height >= 3 && width > 0) {
      const bands = this.bands(now, Math.min(160, Math.max(16, Math.floor(width / 8))));
      const activity = Math.max(...bands.map((b) => b.level));
      const age = now - this.pulses[this.pulses.length - 1].born;
      ctx.globalAlpha = Math.min(1, activity / 0.06, (1.65 - age) / 0.25);
      if (this.mode === 'matrix') this.matrix(bands, width, height);
      else this.flow(bands, width, height);
      ctx.globalAlpha = 1;
    }
    this.raf = window.requestAnimationFrame(this.tick);
  }

  rainbow(width) {
    const gradient = this.ctx.createLinearGradient(0, 0, width, 0);
    ['#5eead4', '#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#6ee7b7'].forEach((color, i) =>
      gradient.addColorStop(i / 5, color),
    );
    return gradient;
  }

  flow(bands, width, height) {
    const ctx = this.ctx;
    const gradient = this.rainbow(width);
    const ground = height - 1;
    for (let layer = 2; layer >= 0; layer--) {
      const points = bands.map((b, i) => ({
        x: (width * i) / (bands.length - 1),
        y: ground - b.level * (height - 3) * (0.6 + layer * 0.21) * (0.86 + 0.14 * Math.sin(i * 0.19 + layer)),
      }));
      const crest = () => {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i++) {
          ctx.quadraticCurveTo(
            points[i].x,
            points[i].y,
            (points[i].x + points[i + 1].x) / 2,
            (points[i].y + points[i + 1].y) / 2,
          );
        }
        const end = points[points.length - 1];
        ctx.lineTo(end.x, end.y);
      };
      ctx.save();
      crest();
      ctx.lineTo(width, ground);
      ctx.lineTo(0, ground);
      ctx.closePath();
      ctx.globalAlpha *= layer === 0 ? 0.16 : 0.07;
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();

      ctx.save();
      crest();
      ctx.strokeStyle = gradient;
      ctx.lineWidth = layer === 0 ? 1.15 : 0.65;
      ctx.globalAlpha *= layer === 0 ? 0.85 : 0.38;
      ctx.stroke();
      ctx.restore();
    }
  }

  matrix(bands, width, height) {
    const ctx = this.ctx;
    const pitch = width / bands.length;
    const cellWidth = Math.min(4.6, pitch * 0.6);
    const rows = Math.max(1, Math.min(6, Math.floor(height / 4)));
    const step = (height - 1) / rows;
    bands.forEach((b, i) => {
      if (b.level < 0.002) return;
      const x = pitch * (i + 0.5);
      const cells = b.level * rows;
      for (let row = 0; row < Math.ceil(cells); row++) {
        ctx.save();
        ctx.globalAlpha *= Math.min(1, cells - row) * 0.88;
        ctx.fillStyle = 'hsl(' + (165 + (i / bands.length) * 200) + ' 84% ' + (65 + row * 2) + '%)';
        ctx.fillRect(x - cellWidth / 2, height - 1 - (row + 1) * step, cellWidth, Math.max(1, step * 0.58));
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha *= Math.min(0.6, b.level * 2.2);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(
        x - cellWidth / 2,
        height - 1 - Math.min(rows - 0.3, Math.min(b.peak, b.level + 0.12) * rows) * step,
        cellWidth,
        0.8,
      );
      ctx.restore();
    });
  }

  clear() {
    if (this.raf) window.cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.pulses = [];
    if (this.ctx) {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  destroy() {
    this.destroyed = true;
    this.clear();
  }
}
