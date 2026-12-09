import { DesktopNature } from './nature.js';
import { DesktopGlow } from './glow.js';
import { DesktopWalkers } from './walkers.js';
import { DesktopRhythm } from './rhythm.js';

const reduced =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const lightQuery =
  typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: light)')
    : null;

const isLightTheme = () => (lightQuery ? lightQuery.matches : false);

const natureCanvas = document.getElementById('nature-canvas');
const glowCanvas = document.getElementById('glow-canvas');
const rhythmCanvas = document.getElementById('rhythm-canvas');
const walkerLayer = document.getElementById('walker-layer');

const nature = new DesktopNature(natureCanvas, reduced, isLightTheme());
const glow = new DesktopGlow(glowCanvas, reduced, isLightTheme());
const walkers = new DesktopWalkers(walkerLayer, reduced);
const rhythm = new DesktopRhythm(rhythmCanvas, reduced);

const NATURE_MODES = new Set(['snow', 'rain', 'sakura', 'meadow', 'maple']);
const WALKER_MODES = new Set(['whaleGirl', 'buddies', 'whale']);
const RHYTHM_MODES = new Set(['flow', 'matrix']);

let activeMode = 'snow';
let demoTimer = 0;

function syncSize() {
  const width = Math.max(1, window.innerWidth || 1200);
  const height = Math.max(40, window.innerHeight || 150);
  const dpr = Math.min(2, Math.round(window.devicePixelRatio || 1));
  nature.resize(width, height, dpr);
  glow.resize(width, height, dpr);
  walkers.resize(width, dpr);
  rhythm.resize(width, dpr);
}

function applyConfig(cfg) {
  if (!cfg) return;
  activeMode = cfg.effect_mode || 'snow';
  nature.setRainIntensity(cfg.rain_intensity || 'drizzle');
  nature.setMode(NATURE_MODES.has(activeMode) ? activeMode : null);
  glow.setEnabled(activeMode === 'glowLine');
  walkers.setMode(WALKER_MODES.has(activeMode) ? activeMode : 'none');
  rhythm.setMode(RHYTHM_MODES.has(activeMode) ? activeMode : 'none');

  const paused = !!cfg.paused;
  nature.setPaused(paused);
  glow.setPaused(paused);
  walkers.setPaused(paused);
  rhythm.setPaused(paused);
}

function triggerHit(x) {
  const clamped = Math.max(0, Math.min(1, Number(x) || 0.5));
  if (NATURE_MODES.has(activeMode)) {
    nature.hit(clamped);
  } else if (activeMode === 'glowLine') {
    glow.hit(clamped);
  } else if (WALKER_MODES.has(activeMode)) {
    walkers.hit(clamped);
  } else if (RHYTHM_MODES.has(activeMode)) {
    rhythm.hit(clamped);
  }
}

function playDemoTyping() {
  if (demoTimer) {
    window.clearInterval(demoTimer);
    demoTimer = 0;
  }
  const sequence = [0.22, 0.34, 0.48, 0.62, 0.74, 0.82, 0.68, 0.51, 0.37, 0.19, 0.28, 0.56, 0.79, 0.45];
  let idx = 0;
  triggerHit(sequence[idx++]);
  demoTimer = window.setInterval(() => {
    if (idx >= sequence.length) {
      window.clearInterval(demoTimer);
      demoTimer = 0;
      return;
    }
    triggerHit(sequence[idx++]);
  }, 170);
}

if (lightQuery && typeof lightQuery.addEventListener === 'function') {
  lightQuery.addEventListener('change', (event) => {
    nature.setTheme(event.matches);
    glow.setTheme(event.matches);
  });
}

window.addEventListener('resize', syncSize);
syncSize();

async function initTauri() {
  const tauri = window.__TAURI__;
  if (!tauri || !tauri.core || !tauri.event) return;

  try {
    const cfg = await tauri.core.invoke('get_config');
    applyConfig(cfg);
  } catch (err) {
    console.warn('[want-to-type] get_config failed:', err);
  }

  await tauri.event.listen('key-hit', (event) => {
    triggerHit(event.payload);
  });

  await tauri.event.listen('config-changed', (event) => {
    applyConfig(event.payload);
  });

  await tauri.event.listen('clear-snow', () => {
    nature.clearSnow();
  });

  await tauri.event.listen('trigger-lightning', () => {
    nature.triggerLightning();
  });

  await tauri.event.listen('plant-wind', () => {
    nature.triggerWind();
  });

  await tauri.event.listen('plant-regrow', () => {
    nature.triggerRegrow();
  });

  await tauri.event.listen('demo-typing', () => {
    if (activeMode === 'glowLine') glow.pulse();
    playDemoTyping();
  });
}

window.addEventListener('contextmenu', (event) => {
  event.preventDefault();
});

initTauri();
