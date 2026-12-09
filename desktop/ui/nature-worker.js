import { createNatureEngine } from './nature-engine.js';

let engine = null;

self.onmessage = (event) => {
  const msg = event.data;
  if (!msg) return;
  if (msg.type === 'init' && msg.canvas) {
    engine = createNatureEngine(
      msg.canvas,
      (w, h) => new OffscreenCanvas(w, h),
      (state) => self.postMessage({ type: 'state', ...state }),
    );
  }
  if (engine) engine.handle(msg);
};
