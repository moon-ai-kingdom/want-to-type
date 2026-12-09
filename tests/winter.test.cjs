const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const CLIENT_SRC = fs.readFileSync(path.join(__dirname, '../client.js'), 'utf8');

function createMockCtx(canvas) {
  const ops = [];
  const noop = () => {};
  const grad = { addColorStop: noop };
  const ctx = {
    canvas, ops,
    globalAlpha: 1, fillStyle: '', strokeStyle: '', lineWidth: 1, lineCap: 'butt', lineJoin: 'miter',
    imageSmoothingEnabled: true,
    setTransform: noop,
    clearRect: (...a) => ops.push(['clearRect', ...a]),
    fillRect: (...a) => ops.push(['fillRect', ...a]),
    rect: (...a) => ops.push(['rect', ...a]),
    beginPath: () => ops.push(['beginPath']),
    closePath: () => ops.push(['closePath']),
    moveTo: (x, y) => ops.push(['moveTo', x, y]),
    lineTo: (x, y) => ops.push(['lineTo', x, y]),
    quadraticCurveTo: (...a) => ops.push(['qCurve', ...a]),
    arc: (...a) => ops.push(['arc', ...a]),
    ellipse: (...a) => ops.push(['ellipse', ...a]),
    clip: () => ops.push(['clip']),
    fill: () => ops.push(['fill', ctx.fillStyle]),
    stroke: () => ops.push(['stroke', ctx.strokeStyle, ctx.lineWidth]),
    save: noop, restore: noop, translate: noop, rotate: noop, scale: noop,
    drawImage: (...a) => ops.push(['drawImage', ...a]),
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
  };
  return ctx;
}

class MockOffscreenCanvas {
  constructor(w, h) {
    this.width = w;
    this.height = h;
    this._ctx = createMockCtx(this);
  }
  getContext() { return this._ctx; }
}

test('winter Worker engine builds localized 1px snow mounds, aligns superellipse(1.5) frost, and clears cleanly', () => {
  const fnStart = CLIENT_SRC.indexOf('function createNatureEngine(');
  const clsIdx = CLIENT_SRC.indexOf('class TypingWinterSnow', fnStart);
  assert.ok(fnStart !== -1 && clsIdx > fnStart);
  const fnSlice = CLIENT_SRC.slice(fnStart, clsIdx);
  const engineFnCode = fnSlice.slice(0, fnSlice.lastIndexOf('}') + 1);

  const workerSrc =
    'const createNatureEngine = ' + engineFnCode + ';\n' +
    'let engine = null;\n' +
    'self.onmessage = e => {\n' +
    '  const d = e.data;\n' +
    '  if (d.type === "canvas") {\n' +
    '    engine = createNatureEngine(d.canvas, (w, h) => new OffscreenCanvas(w, h), st => self.postMessage(st));\n' +
    '    engine.handle({ type: "init", reduced: d.reduced });\n' +
    '    return;\n' +
    '  }\n' +
    '  if (engine) engine.handle(d);\n' +
    '};';

  let lastState = { hasAcc: false, busy: false };
  const sandbox = {
    OffscreenCanvas: MockOffscreenCanvas,
    performance: { now: () => Date.now() },
    Math, Float32Array, Uint8Array, Array, Number, Object,
    setTimeout: () => 1, clearTimeout: () => {},
    postMessage: msg => { lastState = msg; },
    onmessage: null,
  };
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  vm.runInNewContext(workerSrc, sandbox);
  const send = data => sandbox.self.onmessage({ data });

  const mainCanvas = new MockOffscreenCanvas(1, 1);
  send({ type: 'canvas', canvas: mainCanvas, reduced: false });

  const boxW = 720, boxH = 108, padX = 64, bandH = 104, inset = 20;
  const boxOffsetX = 64.4, boxOffsetY = 104.2, spanOffsetX = boxOffsetX + inset, spanWidth = boxW - inset * 2;
  send({ type: 'mode', mode: 'winter' });
  send({
    type: 'resize',
    width: Math.ceil(boxW + padX * 2),
    height: Math.ceil(bandH + boxH + 16),
    dpr: 2, spanWidth, spanOffsetX, boxOffsetX, boxOffsetY,
    boxW, boxH, boxRadii: [28, 28, 28, 28], boxBorder: 0, cornerK: 1.5, reseed: true,
  });

  // Starts bare (no flat pre-baked bar).
  assert.equal(lastState.hasAcc, false);

  // Frost bitmap aligns sub-pixel accurately and traces CSS superellipse(1.5).
  send({ type: 'step', dt: 0.05 });
  const frostDraw = mainCanvas._ctx.ops.find(
    op => op[0] === 'drawImage' && op[2] === boxOffsetX && op[3] === boxOffsetY && op[4] === boxW && op[5] === boxH
  );
  assert.ok(frostDraw);
  const frostOps = frostDraw[1]._ctx.ops;
  const clipIdx = frostOps.findIndex(op => op[0] === 'clip');
  assert.ok(clipIdx > 30);
  const trMid = frostOps.slice(0, clipIdx).filter(op => op[0] === 'lineTo' && op[1] > 700 && op[2] < 20);
  const closest45 = trMid.reduce((best, p) =>
    Math.abs((720 - p[1]) - p[2]) < Math.abs((720 - best[1]) - best[2]) ? p : best
  );
  const expectedCornerDist = 28 * (1 - Math.pow(Math.SQRT1_2, 2 / Math.pow(2, 1.5)));
  assert.ok(Math.abs((720 - closest45[1]) - expectedCornerDist) < 0.25);

  // 3 seconds of snowfall deposits localized micro-mounds right where flakes land.
  for (let k = 0; k < 60; k++) {
    mainCanvas._ctx.ops.length = 0;
    send({ type: 'step', dt: 0.05 });
  }
  assert.equal(lastState.hasAcc, true);
  const fillIdx3s = mainCanvas._ctx.ops.findIndex(op => op[0] === 'fill');
  const lines3s = mainCanvas._ctx.ops.slice(0, fillIdx3s).filter(
    op => op[0] === 'lineTo' && op[1] >= spanOffsetX && op[1] <= spanOffsetX + spanWidth && op[2] <= boxOffsetY
  );
  const max3s = Math.max(...lines3s.map(op => boxOffsetY - op[2]));
  assert.ok(max3s > 0.6 && lines3s.length < spanWidth * 0.92);

  // 48 seconds of mature snowfall stays organically undulating (never flat-tops).
  for (let k = 0; k < 900; k++) {
    mainCanvas._ctx.ops.length = 0;
    send({ type: 'step', dt: 0.05 });
  }
  const fillIdx48 = mainCanvas._ctx.ops.findIndex(op => op[0] === 'fill');
  const maturePts = mainCanvas._ctx.ops.slice(0, fillIdx48).filter(
    op => op[0] === 'lineTo' && op[1] >= spanOffsetX + 30 && op[1] <= spanOffsetX + spanWidth - 30
  );
  const matureH = maturePts.map(op => boxOffsetY - op[2]);
  const matRange = Math.max(...matureH) - Math.min(...matureH);
  assert.ok(matRange > 1.8);

  // Snowplow sweep clears snow and resets busy state.
  send({ type: 'clearAction' });
  assert.equal(lastState.busy, true);
  for (let k = 0; k < 240; k++) send({ type: 'step', dt: 0.05 });
  assert.equal(lastState.busy, false);

  // Send drops accumulated snow immediately.
  for (let k = 0; k < 40; k++) send({ type: 'step', dt: 0.05 });
  send({ type: 'send' });
  assert.equal(lastState.hasAcc, false);

  // Suspend with clearVisual clears canvas cleanly.
  mainCanvas._ctx.ops.length = 0;
  send({ type: 'suspend', value: true, clearVisual: true });
  assert.ok(mainCanvas._ctx.ops.some(op => op[0] === 'clearRect'));
  send({ type: 'suspend', value: false, clearVisual: false });
  send({ type: 'destroy' });
});

test('winter overlay uses safe z-index below host modals/menus and auto-suspends when a DSH modal opens', () => {
  // Verify CSS clear button z-index stays below DSH menus (100) and modals (1000).
  const btnCss = CLIENT_SRC.match(/\.wtt-snow-clear-btn\{[^}]*\}/);
  assert.ok(btnCss && /z-index:11;/.test(btnCss[0]), 'clear button must use z-index:11');

  const events = new Map();
  const observerCbs = [];
  const fireObservers = () => observerCbs.forEach(fn => fn());
  let hasModal = false;
  let appInert = false;

  const makeEl = (tag, extra = {}) => {
    const classes = new Set();
    return Object.assign({
      tagName: tag.toUpperCase(),
      style: { cssText: '', display: '', transform: '' },
      children: [],
      isConnected: true,
      classList: {
        toggle(c, v) { if (v) classes.add(c); else classes.delete(c); },
        remove(c) { classes.delete(c); },
        contains(c) { return classes.has(c); },
      },
      setAttribute() {},
      hasAttribute: name => name === 'data-composer-card',
      addEventListener() {},
      removeEventListener() {},
      getContext: () => createMockCtx({ width: 1, height: 1 }),
      getBoundingClientRect: () => ({ left: 200, top: 600, width: 720, height: 108, right: 920, bottom: 708 }),
      closest: sel => {
        if (sel === '[data-composer-card]') return cardEl;
        if (sel === '[inert]') return appInert ? appRoot : null;
        return null;
      },
      contains: () => false,
      appendChild(n) { this.children.push(n); n.parentNode = this; },
      remove() { this.isConnected = false; },
    }, extra);
  };

  const appRoot = makeEl('div');
  const cardEl = makeEl('div');
  const editorEl = makeEl('textarea', { parentElement: cardEl });
  const body = makeEl('body', { children: [appRoot] });
  const head = makeEl('head');
  const modalEl = makeEl('div', { closest: () => null });

  const document = {
    body, head, hidden: false,
    createElement: tag => makeEl(tag),
    querySelectorAll: sel => {
      if (sel.includes('textarea')) return [editorEl];
      if (sel.includes('aria-modal')) return hasModal ? [modalEl] : [];
      return [];
    },
    addEventListener(n, fn) { events.set('doc:' + n, fn); },
    removeEventListener(n) { events.delete('doc:' + n); },
  };
  const timers = new Map();
  let nextId = 1;
  const window = {
    innerWidth: 1280, innerHeight: 800, devicePixelRatio: 2,
    localStorage: { getItem: () => JSON.stringify({ theme: 'winter' }), setItem() {} },
    matchMedia: () => ({ matches: false }),
    getComputedStyle: () => ({
      borderTopLeftRadius: '28px', borderTopRightRadius: '28px',
      borderBottomRightRadius: '28px', borderBottomLeftRadius: '28px',
      borderTopWidth: '0px',
      getPropertyValue: prop => prop === 'corner-shape' ? 'superellipse(1.5)' : '',
    }),
    addEventListener(n, fn) { events.set('win:' + n, fn); },
    removeEventListener(n) { events.delete('win:' + n); },
    requestAnimationFrame: () => nextId++,
    cancelAnimationFrame() {},
    setTimeout(fn) { const id = nextId++; timers.set(id, fn); return id; },
    clearTimeout(id) { timers.delete(id); },
    __ModuleLoader__: { load(m) { m.factory(n => n === 'react' ? { Component: class {}, createElement() {}, useState: v => [v, () => {}], useEffect() {} } : {}); } },
  };
  class MockMutationObserver {
    constructor(cb) { observerCbs.push(cb); }
    observe() {}
    disconnect() {}
  }

  let source = CLIENT_SRC.replace(
    "    return {\n      inject: ['slots'],",
    "    window.__winterTest = { TypingWinterSnow, updateConfig, getConfig: () => config };\n    return {\n      inject: ['slots'],"
  );
  vm.runInNewContext(source, {
    window, document, navigator: { language: 'zh' },
    performance: { now: () => 1000 },
    MutationObserver: MockMutationObserver,
    console,
  });

  const { TypingWinterSnow, getConfig } = window.__winterTest;
  assert.equal(getConfig().bottomPreset, 'winter');
  assert.equal(getConfig().combo, false);

  const root = makeEl('div');
  const snow = new TypingWinterSnow(root, false);
  assert.ok(/z-index:10;/.test(snow.canvas.style.cssText), 'snow canvas must use z-index:10');

  // Measure layout -> canvas becomes visible and aligns to [data-composer-card].
  assert.equal(snow.measureLayout(true), true);
  assert.equal(snow.canvas.style.display, 'block');
  assert.equal(snow.cachedBorder, 0);
  assert.equal(snow.cachedCornerK, 1.5);

  // Opening a DSH Settings modal (aria-modal="true") suspends and hides the snow layer immediately.
  hasModal = true;
  fireObservers();
  assert.equal(snow.suspendLocks.has('host-modal'), true);
  assert.equal(snow.canvas.style.display, 'none');

  // Closing the modal resumes cleanly once the debounce timer fires.
  hasModal = false;
  fireObservers();
  assert.equal(snow.suspendLocks.has('host-modal'), false);
  for (const fn of [...timers.values()]) fn();
  assert.equal(snow.canvas.style.display, 'block');

  // Marking the app root inert also suspends and hides the snow layer.
  appInert = true;
  fireObservers();
  assert.equal(snow.suspendLocks.has('host-modal'), true);
  assert.equal(snow.canvas.style.display, 'none');

  // Hovering a floating DSH menu above the composer hides the snow clear button.
  appInert = false;
  fireObservers();
  for (const fn of [...timers.values()]) fn();
  snow.hasAcc = true;
  snow.onPointerMove({ clientX: 500, clientY: 620, target: editorEl });
  assert.equal(snow.btnVisible, true);
  const menuEl = makeEl('div', { closest: sel => sel.includes('role="menu"') ? menuEl : null });
  snow.onPointerMove({ clientX: 500, clientY: 620, target: menuEl });
  assert.equal(snow.btnVisible, false);

  snow.destroy();
});

test('nature Worker engine supports light snow, rain drizzle/storm + glass droplets + lightning, and right-side plants', () => {
  const fnStart = CLIENT_SRC.indexOf('function createNatureEngine(');
  const clsIdx = CLIENT_SRC.indexOf('class TypingWinterSnow', fnStart);
  const fnSlice = CLIENT_SRC.slice(fnStart, clsIdx);
  const engineFnCode = fnSlice.slice(0, fnSlice.lastIndexOf('}') + 1);
  const sandbox = {
    OffscreenCanvas: MockOffscreenCanvas,
    performance: { now: () => Date.now() },
    Math, Float32Array, Uint8Array, Uint32Array, Int32Array, Array, Number, Object, Set, Map,
    setTimeout: () => 1, clearTimeout: () => {},
  };
  vm.runInNewContext('this.createNatureEngine = ' + engineFnCode + ';', sandbox);

  const canvas = new MockOffscreenCanvas(988, 240);
  const eng = sandbox.createNatureEngine(canvas, (w, h) => new MockOffscreenCanvas(w, h), () => {});
  const resizeMsg = {
    type: 'resize', width: 988, height: 240, dpr: 2,
    spanWidth: 860, spanOffsetX: 64, boxOffsetX: 64, boxOffsetY: 124,
    boxW: 860, boxH: 96, boxRadii: [28, 28, 28, 28], boxBorder: 1, cornerK: 1.5, reseed: true,
  };

  eng.handle({ type: 'init', reduced: false, light: false, rainIntensity: 'drizzle' });
  eng.handle({ type: 'mode', mode: 'rain' });
  eng.handle(resizeMsg);
  for (let i = 0; i < 40; i++) eng.handle({ type: 'step', dt: 0.016 });
  const glassDraws = canvas._ctx.ops.filter(op => op[0] === 'drawImage' && op[1].width === 32 && op[1].height === 32);
  assert.ok(glassDraws.length > 0, 'rain mode must render 3D glass droplets inside card');

  eng.handle({ type: 'rainIntensity', value: 'storm' });
  eng.handle({ type: 'clearAction' });
  for (let i = 0; i < 20; i++) eng.handle({ type: 'step', dt: 0.016 });

  for (const mode of ['winter', 'sakura', 'meadow', 'maple']) {
    for (const light of [false, true]) {
      eng.handle({ type: 'theme', light });
      eng.handle({ type: 'mode', mode });
      eng.handle(resizeMsg);
      eng.handle({ type: 'step', dt: 0.016 });
      eng.handle({ type: 'hit', x: 0.5 });
      eng.handle({ type: 'step', dt: 0.016 });
    }
  }
  eng.handle({ type: 'destroy' });
});

test('glow shader engine handles missing WebGL gracefully and layout drift tracker realigns after route shift', () => {
  // Verify createGlowShaderEngine extracts cleanly and falls back without throwing when WebGL is unavailable.
  const glowStart = CLIENT_SRC.indexOf('function createGlowShaderEngine(');
  const clsIdx = CLIENT_SRC.indexOf('class TypingWinterSnow', glowStart);
  const glowSlice = CLIENT_SRC.slice(glowStart, clsIdx);
  const glowFnCode = glowSlice.slice(0, glowSlice.lastIndexOf('}') + 1);
  const sandbox = { Math, Float32Array, Object, Number, performance: { now: () => 1000 } };
  vm.runInNewContext('this.createGlowShaderEngine = ' + glowFnCode + ';', sandbox);
  let fellBack = false;
  const noGlCanvas = { width: 800, height: 200, getContext: () => null };
  const eng = sandbox.createGlowShaderEngine(noGlCanvas, () => { fellBack = true; });
  assert.equal(eng.ok, false);
  assert.equal(fellBack, true);
  eng.handle({ type: 'mode', mode: 'glowOuter' });
  eng.handle({ type: 'hit', x: 0.5 });
  eng.handle({ type: 'step', dt: 0.016 });
  eng.handle({ type: 'destroy' });

  // Verify checkLayoutDrift realigns canvas when composer shifts vertically (Chat -> New Conversation route swap)
  // without ResizeObserver firing, and switches away from a hidden keep-alive editor.
  let cardRect = { left: 200, top: 600, width: 720, height: 108, right: 920, bottom: 708 };
  let oldVisible = true;
  let newCardRect = { left: 260, top: 340, width: 680, height: 108, right: 940, bottom: 448 };
  const makeEl = (tag, extra = {}) => Object.assign({
    tagName: tag.toUpperCase(),
    style: { cssText: '', display: '', transform: '' },
    children: [],
    isConnected: true,
    classList: { toggle() {}, remove() {}, contains: () => false },
    setAttribute() {},
    hasAttribute: name => name === 'data-composer-card',
    addEventListener() {},
    removeEventListener() {},
    getContext: () => createMockCtx({ width: 1, height: 1 }),
    getBoundingClientRect: () => cardRect,
    closest: () => null,
    contains: () => false,
    appendChild(n) { this.children.push(n); n.parentNode = this; },
    remove() { this.isConnected = false; },
  }, extra);
  const oldCard = makeEl('div', { getBoundingClientRect: () => oldVisible ? cardRect : { left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 } });
  const oldEditor = makeEl('textarea', {
    parentElement: oldCard,
    closest: sel => sel === '[data-composer-card]' ? oldCard : null,
    getBoundingClientRect: () => oldVisible ? cardRect : { left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 },
  });
  const newCard = makeEl('div', { getBoundingClientRect: () => newCardRect });
  const newEditor = makeEl('textarea', {
    parentElement: newCard,
    closest: sel => sel === '[data-composer-card]' ? newCard : null,
    getBoundingClientRect: () => newCardRect,
  });
  const body = makeEl('body'), head = makeEl('head');
  let editors = [oldEditor];
  const document = {
    body, head, hidden: false,
    createElement: tag => makeEl(tag),
    querySelectorAll: sel => sel.includes('textarea') ? editors : [],
    addEventListener() {}, removeEventListener() {},
  };
  let nextId = 1;
  const intervals = new Map();
  const window = {
    innerWidth: 1280, innerHeight: 800, devicePixelRatio: 2,
    localStorage: { getItem: () => JSON.stringify({ theme: 'winter' }), setItem() {} },
    matchMedia: () => ({ matches: false }),
    getComputedStyle: () => ({
      display: 'block', visibility: 'visible', opacity: '1',
      borderTopLeftRadius: '28px', borderTopRightRadius: '28px',
      borderBottomRightRadius: '28px', borderBottomLeftRadius: '28px',
      borderTopWidth: '0px', getPropertyValue: () => '',
    }),
    addEventListener() {}, removeEventListener() {},
    requestAnimationFrame: () => nextId++, cancelAnimationFrame() {},
    setTimeout: () => nextId++, clearTimeout() {},
    setInterval(fn) { const id = nextId++; intervals.set(id, fn); return id; },
    clearInterval(id) { intervals.delete(id); },
    __ModuleLoader__: { load(m) { m.factory(n => n === 'react' ? { Component: class {}, createElement() {}, useState: v => [v, () => {}], useEffect() {} } : {}); } },
  };
  let source = CLIENT_SRC.replace(
    "    return {\n      inject: ['slots'],",
    "    window.__driftTest = { TypingWinterSnow };\n    return {\n      inject: ['slots'],"
  );
  vm.runInNewContext(source, { window, document, navigator: { language: 'zh' }, performance: { now: () => 1000 }, console });
  const snow = new window.__driftTest.TypingWinterSnow(makeEl('div'), false);
  assert.equal(snow.measureLayout(true), true);
  const topBefore = snow.canvasRect.top;
  // Pure vertical flex re-center (no ResizeObserver event)
  cardRect = { left: 200, top: 360, width: 720, height: 108, right: 920, bottom: 468 };
  for (const fn of [...intervals.values()]) fn();
  assert.equal(snow.canvasRect.top - topBefore, -240, 'heartbeat tracker must realign on pure vertical shift');
  // Keep-alive old editor becomes 0x0 hidden while new page editor mounts
  oldVisible = false;
  editors = [oldEditor, newEditor];
  for (const fn of [...intervals.values()]) fn();
  assert.equal(snow.container, newCard, 'tracker must switch from hidden keep-alive composer to active visible composer');
  assert.equal(snow.box.top, 340);
  snow.destroy();
});
