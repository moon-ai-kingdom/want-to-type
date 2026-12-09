import { createGlowShaderEngine } from './glow-engine.js';

export class DesktopGlow {
  constructor(canvas, reduced, lightTheme = false) {
    this.canvas = canvas;
    this.reduced = !!reduced;
    this.lightTheme = !!lightTheme;
    this.destroyed = false;
    this.enabled = false;
    this.paused = false;
    this.initialized = false;
    this.worker = null;
    this.localEngine = null;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
  }

  ensureInitialized() {
    if (this.initialized || this.destroyed) return;
    this.initialized = true;

    if (
      typeof Worker === 'function' &&
      typeof OffscreenCanvas === 'function' &&
      typeof this.canvas.transferControlToOffscreen === 'function'
    ) {
      try {
        const offscreen = this.canvas.transferControlToOffscreen();
        const worker = new Worker('./glow-worker.js', { type: 'module' });
        worker.onmessage = (event) => {
          if (event.data && event.data.type === 'fallback') {
            this.fallbackToMainThread();
          }
        };
        worker.onerror = () => {
          this.fallbackToMainThread();
        };
        worker.postMessage(
          { type: 'init', canvas: offscreen, reduced: this.reduced, light: this.lightTheme },
          [offscreen],
        );
        this.worker = worker;
        this.syncGeometry();
        return;
      } catch (_) {
        this.worker = null;
      }
    }

    this.createMainThreadEngine();
  }

  createMainThreadEngine() {
    if (this.destroyed) return;
    const engine = createGlowShaderEngine(this.canvas, () => {});
    if (engine && engine.ok) {
      this.localEngine = engine;
      this.localEngine.handle({ type: 'init', reduced: this.reduced, light: this.lightTheme });
      this.syncGeometry();
    }
  }

  fallbackToMainThread() {
    if (this.destroyed || this.localEngine) return;
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    // Replace canvas whose control was transferred to OffscreenCanvas before binding main-thread WebGL.
    const fresh = this.canvas.cloneNode(false);
    if (this.canvas.parentNode) {
      this.canvas.parentNode.replaceChild(fresh, this.canvas);
    }
    this.canvas = fresh;
    this.createMainThreadEngine();
    if (this.enabled) {
      this.sendToEngine({ type: 'mode', mode: 'glowLine' });
      this.sendToEngine({ type: 'suspend', value: this.paused, clearVisual: this.paused });
    }
  }

  sendToEngine(msg) {
    if (this.destroyed || !this.initialized) return;
    if (this.worker) {
      this.worker.postMessage(msg);
    } else if (this.localEngine) {
      this.localEngine.handle(msg);
    }
  }

  syncGeometry() {
    if (!this.initialized || this.width <= 0 || this.height <= 0) return;
    this.sendToEngine({
      type: 'resize',
      width: this.width,
      height: this.height,
      dpr: this.dpr,
      boxOffsetX: 0,
      boxOffsetY: 0,
      boxW: this.width,
      boxH: this.height,
      boxRadii: [0, 0, 0, 0],
      boxBorder: 0,
      cornerK: 1,
    });
  }

  resize(width, height, dpr) {
    this.width = Math.max(1, width);
    this.height = Math.max(40, height);
    this.dpr = Math.min(2, Math.round(dpr || 1));
    this.syncGeometry();
  }

  setEnabled(value) {
    const next = !!value;
    if (next === this.enabled) return;
    this.enabled = next;
    if (next) {
      this.ensureInitialized();
      this.sendToEngine({ type: 'mode', mode: 'glowLine' });
      this.sendToEngine({ type: 'suspend', value: this.paused, clearVisual: this.paused });
    } else if (this.initialized) {
      this.sendToEngine({ type: 'mode', mode: null });
    }
  }

  setPaused(value) {
    const next = !!value;
    if (next === this.paused) return;
    this.paused = next;
    if (this.initialized) {
      this.sendToEngine({ type: 'suspend', value: next, clearVisual: next });
    }
  }

  setTheme(light) {
    const next = !!light;
    if (next === this.lightTheme) return;
    this.lightTheme = next;
    if (this.initialized) {
      this.sendToEngine({ type: 'theme', light: next });
    }
  }

  hit(x) {
    if (!this.enabled || this.paused) return;
    this.sendToEngine({ type: 'hit', x });
  }

  pulse() {
    if (!this.enabled || this.paused) return;
    this.sendToEngine({ type: 'send' });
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
