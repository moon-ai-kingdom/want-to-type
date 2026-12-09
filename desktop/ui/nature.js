import { createNatureEngine, SNOWPLOW_SVG, WIPER_SVG } from './nature-engine.js';

const MODE_MAP = {
  snow: 'winter',
  winter: 'winter',
  rain: 'rain',
  sakura: 'sakura',
  meadow: 'meadow',
  maple: 'maple',
};

export class DesktopNature {
  constructor(canvas, reduced, lightTheme = false) {
    this.canvas = canvas;
    this.reduced = !!reduced;
    this.lightTheme = !!lightTheme;
    this.destroyed = false;
    this.worker = null;
    this.localEngine = null;
    this.mode = null;
    this.paused = false;
    this.rainIntensity = 'drizzle';
    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    this.initEngine();
    this.loadVehicleBitmaps();
  }

  initEngine() {
    if (
      typeof Worker === 'function' &&
      typeof OffscreenCanvas === 'function' &&
      typeof this.canvas.transferControlToOffscreen === 'function'
    ) {
      try {
        const offscreen = this.canvas.transferControlToOffscreen();
        const worker = new Worker('./nature-worker.js', { type: 'module' });
        worker.onerror = () => {};
        worker.postMessage(
          { type: 'init', canvas: offscreen, reduced: this.reduced, light: this.lightTheme },
          [offscreen],
        );
        this.worker = worker;
        return;
      } catch (_) {
        this.worker = null;
      }
    }

    this.localEngine = createNatureEngine(
      this.canvas,
      (w, h) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        return c;
      },
      () => {},
    );
    this.localEngine.handle({ type: 'init', reduced: this.reduced, light: this.lightTheme });
  }

  sendToEngine(msg, transfer) {
    if (this.destroyed) return;
    if (this.worker) {
      this.worker.postMessage(msg, transfer || []);
    } else if (this.localEngine) {
      this.localEngine.handle(msg);
    }
  }

  loadVehicleBitmaps() {
    const load = (name, svg, w, h) => {
      const img = new Image();
      img.onload = () => {
        if (this.destroyed) return;
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const octx = off.getContext('2d');
        if (!octx) return;
        octx.drawImage(img, 0, 0, w, h);
        if (this.worker && typeof createImageBitmap === 'function') {
          createImageBitmap(off)
            .then((bmp) => {
              if (this.destroyed) {
                bmp.close();
                return;
              }
              this.sendToEngine({ type: 'bitmap', name, bitmap: bmp }, [bmp]);
            })
            .catch(() => {});
        } else {
          this.sendToEngine({ type: 'bitmap', name, bitmap: off });
        }
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    };
    load('plow', SNOWPLOW_SVG, 156, 88);
    load('wiper', WIPER_SVG, 96, 57);
  }

  resize(width, height, dpr) {
    this.width = Math.max(1, width);
    this.height = Math.max(40, height);
    this.dpr = Math.min(2, Math.round(dpr || 1));
    this.sendToEngine({
      type: 'resize',
      width: this.width,
      height: this.height,
      dpr: this.dpr,
      spanWidth: this.width,
      spanOffsetX: 0,
      boxOffsetX: 0,
      boxOffsetY: Math.max(24, this.height - 1),
      boxW: this.width,
      boxH: 1,
      boxRadii: [0, 0, 0, 0],
      boxBorder: 0,
      cornerK: 1,
    });
  }

  setMode(desktopMode) {
    const mapped = MODE_MAP[desktopMode] || null;
    if (mapped === this.mode) return;
    this.mode = mapped;
    this.sendToEngine({ type: 'mode', mode: mapped });
  }

  setPaused(value) {
    const next = !!value;
    if (next === this.paused) return;
    this.paused = next;
    this.sendToEngine({ type: 'suspend', value: next, clearVisual: next });
  }

  setTheme(light) {
    const next = !!light;
    if (next === this.lightTheme) return;
    this.lightTheme = next;
    this.sendToEngine({ type: 'theme', light: next });
  }

  setRainIntensity(intensity) {
    const next = intensity === 'storm' ? 'storm' : 'drizzle';
    if (next === this.rainIntensity) return;
    this.rainIntensity = next;
    this.sendToEngine({ type: 'rainIntensity', value: next });
  }

  hit(x) {
    if (!this.mode || this.paused) return;
    this.sendToEngine({ type: 'hit', x });
  }

  clearSnow() {
    if (this.mode !== 'winter' || this.paused) return;
    this.sendToEngine({ type: 'clearAction' });
  }

  triggerLightning() {
    if (this.mode !== 'rain' || this.paused) return;
    this.sendToEngine({ type: 'clearAction' });
  }

  triggerWind() {
    if ((this.mode !== 'sakura' && this.mode !== 'meadow' && this.mode !== 'maple') || this.paused) return;
    this.sendToEngine({ type: 'windAction' });
  }

  triggerRegrow() {
    if ((this.mode !== 'sakura' && this.mode !== 'meadow' && this.mode !== 'maple') || this.paused) return;
    this.sendToEngine({ type: 'regrowAction' });
  }

  destroy() {
    this.destroyed = true;
    this.sendToEngine({ type: 'destroy' });
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.localEngine = null;
  }
}
