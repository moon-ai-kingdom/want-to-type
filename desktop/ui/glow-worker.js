import { createGlowShaderEngine } from './glow-engine.js';

let engine = null;

self.onmessage = (event) => {
  const msg = event.data;
  if (!msg) return;
  if (msg.type === 'init' && msg.canvas) {
    engine = createGlowShaderEngine(msg.canvas, () => {
      self.postMessage({ type: 'fallback' });
    });
  }
  if (engine && engine.ok) {
    engine.handle(msg);
  }
};
