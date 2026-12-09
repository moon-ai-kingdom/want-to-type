// Auto-extracted verbatim from ../work/dsh-plugin-type/client.js via scripts/extract-assets.mjs

export const SNOWPLOW_SVG =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 68" fill="none">' +
      '<defs>' +
      '<linearGradient id="cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd55a"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient>' +
      '<linearGradient id="bed" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#b45309"/></linearGradient>' +
      '<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#93c5fd"/><stop offset="45%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>' +
      '<linearGradient id="blade" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="65%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>' +
      '<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#64748b"/></linearGradient>' +
      '<linearGradient id="chassis" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>' +
      '</defs>' +
      '<rect x="8" y="25" width="42" height="22" rx="4" fill="url(#bed)" stroke="#92400e" stroke-width="1.2"/>' +
      '<path d="M12 25 L46 25 L42 18 L16 18 Z" fill="#e2e8f0" opacity="0.9"/>' +
      '<path d="M15 21 Q29 14 43 21" fill="#ffffff"/>' +
      '<path d="M14 40 L20 33 M23 40 L29 33 M32 40 L38 33" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>' +
      '<rect x="6" y="34" width="3.5" height="7" rx="1.5" fill="#ef4444"/>' +
      '<rect x="10" y="45" width="76" height="8" rx="3" fill="url(#chassis)"/>' +
      '<path d="M52 46 V18 C52 14.5 54.8 12 58.2 12 H74.5 C77.2 12 79.5 13.6 80.7 16 L88.5 29 C89.5 30.8 90 32.8 90 34.8 V46 Z" fill="url(#cab)" stroke="#92400e" stroke-width="1.2"/>' +
      '<rect x="62" y="9" width="10" height="3.5" rx="1.5" fill="#334155"/>' +
      '<path d="M58 17 H74.2 C75.8 17 77.2 17.9 78 19.3 L83.8 29.5 H58 Z" fill="url(#glass)"/>' +
      '<path d="M61 18.8 L67 18.8 L63 27.8 L59.5 27.8 Z" fill="#ffffff" opacity="0.22"/>' +
      '<line x1="71.5" y1="17" x2="71.5" y2="29.5" stroke="#d97706" stroke-width="1.6"/>' +
      '<rect x="62" y="34" width="5.5" height="2" rx="1" fill="#78350f"/>' +
      '<rect x="86.5" y="35" width="4" height="5.5" rx="1.5" fill="#fef08a" stroke="#ca8a04" stroke-width="0.8"/>' +
      '<path d="M84 44 L101 41 M85 49 L100 52" stroke="url(#steel)" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="93" cy="43" r="1.8" fill="#cbd5e1"/>' +
      '<path d="M100 22 C111 31 114 45 109 59 L101 59 C105 46 102 33 94 25 Z" fill="url(#blade)" stroke="#92400e" stroke-width="1.2"/>' +
      '<path d="M100.5 24 C108 32 110.5 44 107 56" stroke="#fef9c3" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>' +
      '<path d="M100.5 56.5 H110.2 L109.2 60 H99.8 Z" fill="url(#steel)"/>' +
      '<path d="M18 53 A11 11 0 0 1 40 53 Z" fill="#0f172a"/>' +
      '<path d="M61 53 A11 11 0 0 1 83 53 Z" fill="#0f172a"/>' +
      '</svg>';

export const WIPER_SVG =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 38" fill="none">' +
      '<defs>' +
      '<linearGradient id="wb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bae6fd"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>' +
      '<linearGradient id="wm" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>' +
      '</defs>' +
      '<rect x="6" y="10" width="34" height="17" rx="8" fill="url(#wb)" stroke="#0369a1" stroke-width="1.3"/>' +
      '<rect x="13" y="13" width="16" height="4.5" rx="2.2" fill="#e0f2fe" opacity="0.65"/>' +
      '<path d="M39 18 L52 15 L52 34 L47 34 L47 21 L39 22 Z" fill="url(#wm)"/>' +
      '<rect x="46" y="32" width="11" height="4.5" rx="2" fill="#0f172a"/>' +
      '<rect x="47" y="33.5" width="9" height="1.5" rx="0.7" fill="#38bdf8"/>' +
      '<circle cx="15" cy="29" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<circle cx="31" cy="29" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4"/>' +
      '</svg>';

export function createNatureEngine(canvas, makeSurface, onStateChange) {
      const ctx = canvas.getContext('2d', { alpha: true });
      const clampVal = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
      const isPlantMode = m => m === 'sakura' || m === 'maple' || m === 'meadow';
      const isGlowMode = m => m === 'glowOuter' || m === 'glowLine' || m === 'glowPointer' || m === 'glowInner';
      const BAND_H = 124;
      const PAD_X = 64;
      const BELOW_H = 116;
      const MAX_DROPS = 160;
      const MAX_PLANT_LEAVES = 660;
      const PLANT_PX = 1.0; // 1 CSS px crisp art-pixel grid (= 2x2 physical px on Retina), unlocking true thick-to-1px delicate branches & lacy pixel foliage!

      let binSize = 1;
      let mode = null;
      let reduced = false;
      let lightTheme = false;
      let suspended = false;
      let spanWidth = 0;
      let spanOffsetX = PAD_X;
      let boxOffsetX = PAD_X;
      let boxOffsetY = BAND_H;
      let boxW = 0;
      let boxH = 0;
      let boxRadii = [16, 16, 16, 16];
      let boxBorder = 0;
      let cornerK = 1;
      let frostAlpha = 0;
      let frostBitmap = null;
      let canvasW = 0;
      let canvasH = 0;
      let dpr = 1;
      let maxHeight = 8.5;
      let bins = 0;
      let heights = new Float32Array(0);
      let capProfile = new Float32Array(0);
      let relaxSteps = 0;
      let hasAccCached = false;
      let busyCached = false;
      let plantAttachedCached = -1;
      let plantTotalCached = -1;
      let plantStormCached = false;

      let raf = 0;
      let lastTime = 0;
      let lastDrawAt = 0;
      let elapsed = 0;
      let wind = 0;
      let windTarget = 0;

      let flakes = [];
      let sweeper = null;

      // FeralUI Pixel-Play inspired right-side plant runtime state (sakura / maple / bush[meadow])
      let plantState = null; // live instance for current plant mode
      let typingBoost = 0;   // 0..1 smooth typing acceleration scalar (ramps up on keystrokes, eases when idle)
      let plantStorm = null; // { elapsed, duration, stripTime }
      let plantLeaves = [];  // active drifting / storm-blown pixel leaves & petals
      let plantGround = [];  // fallen petals / leaves resting on the input card top border

      // Apple Weather + SardineFish/raindrop-fx inspired Rain + Glass Droplet Adhesion/Sliding + Forked Lightning runtime state!
      const MAX_RAIN = 150;
      const MAX_RAIN_SPLASH = 240;
      const MAX_RAIN_RIPPLES = 56;
      const MAX_GLASS_DROPS = 54;
      const RAIN_RIM_BINS = 48;
      const rainPool = {
        x: new Float32Array(MAX_RAIN),
        y: new Float32Array(MAX_RAIN),
        vy: new Float32Array(MAX_RAIN),
        len: new Float32Array(MAX_RAIN),
        wTop: new Float32Array(MAX_RAIN),
        wBot: new Float32Array(MAX_RAIN),
        alpha: new Float32Array(MAX_RAIN),
        slant: new Float32Array(MAX_RAIN),
        layer: new Uint8Array(MAX_RAIN),
        count: 0,
      };
      const rainSplash = {
        x: new Float32Array(MAX_RAIN_SPLASH),
        y: new Float32Array(MAX_RAIN_SPLASH),
        vx: new Float32Array(MAX_RAIN_SPLASH),
        vy: new Float32Array(MAX_RAIN_SPLASH),
        r: new Float32Array(MAX_RAIN_SPLASH),
        age: new Float32Array(MAX_RAIN_SPLASH),
        life: new Float32Array(MAX_RAIN_SPLASH),
        alpha: new Float32Array(MAX_RAIN_SPLASH),
        bright: new Uint8Array(MAX_RAIN_SPLASH),
        count: 0,
      };
      const rainRipples = {
        x: new Float32Array(MAX_RAIN_RIPPLES),
        y: new Float32Array(MAX_RAIN_RIPPLES),
        ang: new Float32Array(MAX_RAIN_RIPPLES),
        age: new Float32Array(MAX_RAIN_RIPPLES),
        life: new Float32Array(MAX_RAIN_RIPPLES),
        maxRx: new Float32Array(MAX_RAIN_RIPPLES),
        crownH: new Float32Array(MAX_RAIN_RIPPLES),
        alpha: new Float32Array(MAX_RAIN_RIPPLES),
        count: 0,
      };
      const rainRimHeat = new Float32Array(RAIN_RIM_BINS);
      let rainBeads = [];      // clinging translucent droplets along card top rounded contour
      let glassDrops = [];     // raindrop-fx inspired clinging, coalescing & sliding 3D water beads inside [data-composer-card] glass!
      let glassNextId = 1;
      let glassSpawnTimer = 0;
      let rainBolts = [];      // active exquisite forked lightning bolts
      let rainFlash = 0;       // 0..1 smooth sheet-lightning atmospheric flash envelope
      let rainFlashX = 0;      // X focus of current sheet-lightning glow
      let rainBoost = 0;       // 0..1 gentle typing / squall intensity boost
      let rainIntensity = 'drizzle'; // 'drizzle' (default serene vertical Apple light rain) | 'storm' (heavy slanted rain + lightning)
      let rainStormMix = 0;    // 0..1 smooth live transition scalar (0=drizzle, 1=storm)
      let rainWind = 0;        // smooth horizontal rain drift (px/s: ~0 in drizzle, -62..-98 in storm)
      let rainWindTarget = 0;
      let nextLightningIn = 999; // seconds until next natural lightning strike (active in storm mode)

      // Zero-allocation fixed typed-array drop pool (swap-remove on expiry -> zero GC!).
      let dropCount = 0;
      const dX = new Float32Array(MAX_DROPS);
      const dY = new Float32Array(MAX_DROPS);
      const dVx = new Float32Array(MAX_DROPS);
      const dVy = new Float32Array(MAX_DROPS);
      const dR = new Float32Array(MAX_DROPS);
      const dAge = new Float32Array(MAX_DROPS);
      const dLife = new Float32Array(MAX_DROPS);
      const dVar = new Uint8Array(MAX_DROPS);

      const bitmaps = { plow: null, wiper: null };
      const plantBlueprints = {};
      let grads = {};

      // Pre-render soft particle sprites once inside the engine's own thread.
      const flakeSprite = makeSurface(16, 16);
      const fctx = flakeSprite.getContext('2d');
      if (fctx && typeof fctx.createRadialGradient === 'function') {
        const g = fctx.createRadialGradient(8, 8, 0.5, 8, 8, 8);
        g.addColorStop(0, 'rgba(255,255,255,0.98)');
        g.addColorStop(0.45, 'rgba(235,246,255,0.75)');
        g.addColorStop(1, 'rgba(205,232,255,0)');
        fctx.fillStyle = g;
        fctx.fillRect(0, 0, 16, 16);
      }

      const flakeSpriteLight = makeSurface(16, 16);
      const flctx = flakeSpriteLight.getContext('2d');
      if (flctx && typeof flctx.createRadialGradient === 'function') {
        const g = flctx.createRadialGradient(8, 8, 0.5, 8, 8, 8);
        g.addColorStop(0, 'rgba(136,180,227,0.96)');
        g.addColorStop(0.45, 'rgba(166,202,238,0.72)');
        g.addColorStop(1, 'rgba(196,222,248,0)');
        flctx.fillStyle = g;
        flctx.fillRect(0, 0, 16, 16);
      }

      // Pre-render ultra-slender Apple Weather / web-weather falling rain streak sprites (dark & light themes)
      // — gossamer-fine 0.5..1.05px liquid streaks fading cleanly from invisible tail to soft rounded tip (never bulky spears!).
      function makeAppleDropSprite(isLight, sharpness) {
        const sw = 12, sh = 64;
        const surf = makeSurface(sw, sh);
        const g = surf.getContext('2d');
        if (!g || typeof g.createLinearGradient !== 'function' || typeof g.arc !== 'function') return surf;
        const cx = sw * 0.5;
        const traceFilament = (rTip, topY, botY) => {
          const span = Math.max(12, botY - topY);
          g.beginPath();
          g.moveTo(cx, topY);
          g.quadraticCurveTo(cx + rTip * 0.34, topY + span * 0.62, cx + rTip, botY - rTip);
          g.arc(cx, botY - rTip, rTip, 0, Math.PI, false);
          g.quadraticCurveTo(cx - rTip * 0.34, topY + span * 0.62, cx, topY);
          g.closePath();
        };

        // 1. Subtle soft atmospheric water halo along slender filament
        const rHalo = 2.6 + (1 - sharpness) * 0.45;
        const haloTop = 2, haloBot = sh - 1.5;
        traceFilament(rHalo, haloTop, haloBot);
        const hg = g.createLinearGradient(0, haloTop, 0, haloBot);
        if (isLight) {
          hg.addColorStop(0, 'rgba(98, 152, 218, 0)');
          hg.addColorStop(0.45, 'rgba(88, 146, 214, 0.12)');
          hg.addColorStop(0.88, 'rgba(74, 134, 206, 0.24)');
          hg.addColorStop(1, 'rgba(62, 124, 198, 0.26)');
        } else {
          hg.addColorStop(0, 'rgba(176, 214, 255, 0)');
          hg.addColorStop(0.45, 'rgba(186, 222, 255, 0.10)');
          hg.addColorStop(0.88, 'rgba(206, 232, 255, 0.22)');
          hg.addColorStop(1, 'rgba(224, 242, 255, 0.24)');
        }
        g.fillStyle = hg;
        g.fill();

        // 2. Gossamer-fine translucent liquid filament tapering smoothly into a slender rounded leading tip
        const rTip = 1.65 + sharpness * 0.42;
        const bodyTop = 4, bodyBot = sh - 2.6;
        traceFilament(rTip, bodyTop, bodyBot);
        const bg = g.createLinearGradient(0, bodyTop, 0, bodyBot);
        if (isLight) {
          bg.addColorStop(0, 'rgba(96, 152, 218, 0)');
          bg.addColorStop(0.24, 'rgba(82, 140, 210, 0.34)');
          bg.addColorStop(0.74, 'rgba(62, 122, 196, 0.80)');
          bg.addColorStop(0.94, 'rgba(46, 108, 188, 0.96)');
          bg.addColorStop(1, 'rgba(58, 120, 196, 0.82)');
        } else {
          bg.addColorStop(0, 'rgba(196, 226, 255, 0)');
          bg.addColorStop(0.24, 'rgba(208, 234, 255, 0.30)');
          bg.addColorStop(0.74, 'rgba(228, 244, 255, 0.78)');
          bg.addColorStop(0.94, 'rgba(248, 252, 255, 0.96)');
          bg.addColorStop(1, 'rgba(230, 245, 255, 0.80)');
        }
        g.fillStyle = bg;
        g.fill();

        return surf;
      }

      // Pre-render photorealistic 3D optical convex glass water-droplet sprites (inspired by SardineFish/raindrop-fx compose.glsl!)
      // Includes: downward contact shadow, inverted sky-refraction lens shading (darker top, glowing lower caustic crescent),
      // crisp upper-left Blinn-Phong specular highlight, and delicate glass meniscus rim!
      function makeGlassDropSprite(isLight) {
        const s = 32;
        const surf = makeSurface(s, s);
        const g = surf.getContext('2d');
        if (!g || typeof g.createRadialGradient !== 'function' || typeof g.ellipse !== 'function') return surf;
        const cx = 16, cy = 15.2, r = 10.2;

        // 1. Soft downward gravity contact shadow directly underneath the glass bead
        const shg = g.createRadialGradient(cx, cy + 2.7, r * 0.34, cx, cy + 2.7, r * 1.20);
        if (isLight) {
          shg.addColorStop(0, 'rgba(54, 94, 146, 0.34)');
          shg.addColorStop(0.68, 'rgba(74, 114, 168, 0.16)');
          shg.addColorStop(1, 'rgba(74, 114, 168, 0)');
        } else {
          shg.addColorStop(0, 'rgba(0, 6, 18, 0.56)');
          shg.addColorStop(0.70, 'rgba(0, 8, 22, 0.24)');
          shg.addColorStop(1, 'rgba(0, 8, 22, 0)');
        }
        g.fillStyle = shg;
        g.beginPath();
        g.arc(cx, cy + 2.7, r * 1.20, 0, Math.PI * 2);
        g.fill();

        // 2. Convex refractive liquid lens dome (real water inverts overhead light: cool darker upper dome -> luminous lower caustic!)
        g.save();
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.clip();

        const lens = g.createLinearGradient(cx, cy - r, cx, cy + r);
        if (isLight) {
          lens.addColorStop(0, 'rgba(78, 134, 198, 0.46)');
          lens.addColorStop(0.42, 'rgba(148, 194, 238, 0.22)');
          lens.addColorStop(0.78, 'rgba(218, 238, 255, 0.50)');
          lens.addColorStop(1, 'rgba(255, 255, 255, 0.92)');
        } else {
          lens.addColorStop(0, 'rgba(14, 26, 46, 0.46)');
          lens.addColorStop(0.45, 'rgba(96, 140, 192, 0.18)');
          lens.addColorStop(0.80, 'rgba(186, 222, 255, 0.42)');
          lens.addColorStop(1, 'rgba(238, 248, 255, 0.72)');
        }
        g.fillStyle = lens;
        g.fillRect(cx - r, cy - r, r * 2, r * 2);

        // Focused lower-inner caustic crescent (signature refracted water-on-glass glow!)
        const caust = g.createRadialGradient(cx + 0.6, cy + r * 0.56, 0.5, cx + 0.6, cy + r * 0.56, r * 0.78);
        if (isLight) {
          caust.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
          caust.addColorStop(0.55, 'rgba(196, 226, 252, 0.46)');
          caust.addColorStop(1, 'rgba(156, 198, 242, 0)');
        } else {
          caust.addColorStop(0, 'rgba(244, 250, 255, 0.80)');
          caust.addColorStop(0.55, 'rgba(174, 214, 255, 0.34)');
          caust.addColorStop(1, 'rgba(130, 184, 245, 0)');
        }
        g.fillStyle = caust;
        g.fillRect(cx - r, cy - r, r * 2, r * 2);

        // Upper-left Blinn-Phong specular glass pinpoint highlight
        g.save();
        g.translate(cx - r * 0.34, cy - r * 0.36);
        g.rotate(-0.55);
        g.fillStyle = isLight ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.96)';
        g.beginPath();
        g.ellipse(0, 0, r * 0.25, r * 0.14, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();

        // Crisp subtle second micro glint
        g.fillStyle = isLight ? 'rgba(255, 255, 255, 0.82)' : 'rgba(242, 250, 255, 0.72)';
        g.beginPath();
        g.arc(cx - r * 0.14, cy - r * 0.12, r * 0.085, 0, Math.PI * 2);
        g.fill();

        g.restore();

        // 3. Delicate 3D meniscus edge rim (crisper upper contour + luminous translucent lower lip)
        g.strokeStyle = isLight ? 'rgba(72, 124, 188, 0.58)' : 'rgba(164, 206, 252, 0.32)';
        g.lineWidth = 1.15;
        g.beginPath();
        g.arc(cx, cy, r - 0.3, Math.PI * 1.06, Math.PI * 1.94);
        g.stroke();

        g.strokeStyle = isLight ? 'rgba(116, 166, 220, 0.64)' : 'rgba(232, 246, 255, 0.54)';
        g.lineWidth = 1.15;
        g.beginPath();
        g.arc(cx, cy, r - 0.3, Math.PI * 0.10, Math.PI * 0.90);
        g.stroke();

        return surf;
      }

      function makeBeadSprite(isLight) {
        const s = 16;
        const surf = makeSurface(s, s);
        const g = surf.getContext('2d');
        if (!g || typeof g.createRadialGradient !== 'function') return surf;
        const bg = g.createRadialGradient(6.6, 6.2, 0.6, 8, 8, 6.5);
        if (isLight) {
          bg.addColorStop(0, 'rgba(236, 247, 255, 0.96)');
          bg.addColorStop(0.42, 'rgba(116, 170, 228, 0.82)');
          bg.addColorStop(0.82, 'rgba(82, 140, 206, 0.56)');
          bg.addColorStop(1, 'rgba(92, 148, 212, 0)');
        } else {
          bg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
          bg.addColorStop(0.45, 'rgba(216, 238, 255, 0.78)');
          bg.addColorStop(0.82, 'rgba(154, 198, 248, 0.44)');
          bg.addColorStop(1, 'rgba(130, 182, 242, 0)');
        }
        g.fillStyle = bg;
        g.fillRect(0, 0, s, s);
        return surf;
      }

      const rainSpritesDark = [makeAppleDropSprite(false, 0.25), makeAppleDropSprite(false, 0.62), makeAppleDropSprite(false, 1.0)];
      const rainSpritesLight = [makeAppleDropSprite(true, 0.25), makeAppleDropSprite(true, 0.62), makeAppleDropSprite(true, 1.0)];
      const beadSpriteDark = makeBeadSprite(false);
      const beadSpriteLight = makeBeadSprite(true);
      const glassDropSpriteDark = makeGlassDropSprite(false);
      const glassDropSpriteLight = makeGlassDropSprite(true);

      const crystalSprite = makeSurface(16, 16);
      const cctx = crystalSprite.getContext('2d');
      if (cctx && typeof cctx.moveTo === 'function') {
        cctx.translate(8, 8);
        cctx.strokeStyle = '#eef7ff';
        cctx.lineWidth = 1.2;
        cctx.lineCap = 'round';
        cctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          const dx = Math.cos(a) * 5.5, dy = Math.sin(a) * 5.5;
          cctx.moveTo(-dx, -dy);
          cctx.lineTo(dx, dy);
        }
        cctx.stroke();
      }

      const waterSprite = makeSurface(14, 14);
      const wctx = waterSprite.getContext('2d');
      if (wctx && typeof wctx.createRadialGradient === 'function') {
        const g = wctx.createRadialGradient(6, 5, 0.5, 7, 7, 6.5);
        g.addColorStop(0, 'rgba(235,248,255,0.95)');
        g.addColorStop(0.55, 'rgba(130,202,255,0.75)');
        g.addColorStop(1, 'rgba(90,170,245,0)');
        wctx.fillStyle = g;
        wctx.fillRect(0, 0, 14, 14);
      }

      /* ---------- High-Craft Botanical Pixel-Art Plant Engine (1px-precision thick-to-fine branches + airy lacy foliage) ----------
         Sculpted multi-taper crooked skeletons (wide gnarled root buttress tapering smoothly to razor-crisp
         1px Bresenham forked twigs) + ~460-540 lacy/serrated pixel-art leaf/blossom clusters anchored tightly
         to branch tips with authentic negative-space windows (never plump/round). Leaves drift gently at rest,
         accelerate smoothly while typing, billow slowly off on Wind (起风, zero wind lines), and regrow on Regrow (重生). */
      const PLANT_SPECS = {
        sakura: {
          seed: 104729,
          rightInset: 62,
          bark: ['#221010', '#3d1e1b', '#663831'],
          // 8-tone painterly sakura palette matching reference: deep mauve-rose -> dusty sakura -> soft blush -> crisp light pink flecks
          tones: ['#8f4863', '#b1607d', '#cc7a97', '#e096b1', '#efb3c9', '#f8cede', '#ffe4ef', '#fff5f9'],
          lightX: 0.28,
          lightY: -0.96,
          clusterShape: 'blossom',
          spurCount: 16,
          baseCarpet: { halfW: 34, maxH: 3.8, moss: ['#394a28', '#526538', '#687d48'], colors: ['#b3607f', '#d484a2', '#eca9c2', '#f8cede', '#ffe7f1'] },
          // Shorter, graceful courtyard sakura (~72px skeleton / ~78px total height) with sleek flaring trunk -> hair-fine 1px crooked twigs!
          rawSegs: [
            [-1,  1,   0,   2, -10,  7.6, 5.0, 0, 0], // 0: slender gracefully flared root
            [ 0,  2, -10,   0, -20,  5.0, 3.8, 0, 0], // 1: sinuous lower trunk
            [ 1,  0, -20,  -3, -29,  3.8, 2.7, 0, 0], // 2: upper trunk curving gently left
            // Far-left graceful crooked bough + upturned 1px tips (group 1)
            [ 2, -2, -26, -12, -32,  2.5, 1.7, 1, 1], // 3
            [ 3,-12, -32, -23, -36,  1.7, 1.1, 2, 1], // 4
            [ 4,-23, -36, -34, -39,  1.1, 0.8, 3, 1], // 5
            [ 5,-34, -39, -41, -44,  0.8, 0.7, 3, 1], // 6: delicate curled tip
            [ 4,-23, -36, -31, -34,  0.9, 0.7, 3, 1], // 7
            [ 3,-16, -34, -25, -43,  1.3, 0.9, 2, 1], // 8
            [ 8,-25, -43, -35, -49,  0.9, 0.7, 3, 1], // 9
            [ 8,-25, -43, -28, -54,  0.9, 0.7, 3, 1], // 10
            [10,-28, -54, -33, -59,  0.8, 0.7, 3, 1], // 11
            // Upper-left ascending crooked limb (asymmetric tallest crest on upper-left-center!) (group 2)
            [ 2, -3, -29, -10, -40,  2.2, 1.5, 1, 2], // 12
            [12,-10, -40, -16, -50,  1.5, 1.0, 2, 2], // 13
            [13,-16, -50, -19, -61,  1.0, 0.8, 3, 2], // 14
            [14,-19, -61, -24, -68,  0.8, 0.7, 3, 2], // 15
            [14,-19, -61, -14, -71,  0.8, 0.7, 3, 2], // 16
            [13,-16, -50, -25, -56,  1.0, 0.8, 3, 2], // 17
            [12,-10, -40,  -6, -52,  1.1, 0.8, 2, 2], // 18
            [18, -6, -52,  -9, -65,  0.8, 0.7, 3, 2], // 19
            // Central twisting leader (group 3)
            [ 2, -3, -29,   1, -41,  2.1, 1.4, 1, 3], // 20
            [20,  1, -41,  -1, -53,  1.4, 0.9, 2, 3], // 21
            [21, -1, -53,   2, -64,  0.9, 0.8, 3, 3], // 22
            [22,  2, -64,  -2, -71,  0.8, 0.7, 3, 3], // 23
            [22,  2, -64,   9, -69,  0.8, 0.7, 3, 3], // 24
            [20,  1, -41,   9, -51,  1.3, 0.9, 2, 3], // 25
            [25,  9, -51,  13, -62,  0.9, 0.7, 3, 3], // 26
            [25,  9, -51,  19, -56,  0.9, 0.7, 3, 3], // 27
            // Right-sweeping graceful S-bough + lower drooping sakura cloud arm (group 4)
            [ 1,  0, -23,  10, -30,  2.6, 1.7, 1, 4], // 28
            [28, 10, -30,  18, -39,  1.7, 1.2, 2, 4], // 29
            [29, 18, -39,  28, -44,  1.2, 0.9, 2, 4], // 30
            [30, 28, -44,  37, -47,  0.9, 0.7, 3, 4], // 31
            [31, 37, -47,  42, -52,  0.8, 0.7, 3, 4], // 32
            [29, 18, -39,  24, -50,  1.1, 0.8, 2, 4], // 33
            [33, 24, -50,  28, -59,  0.9, 0.7, 3, 4], // 34
            [34, 28, -59,  34, -62,  0.8, 0.7, 3, 4], // 35
            [34, 28, -59,  22, -66,  0.8, 0.7, 3, 4], // 36
            [28, 10, -30,  20, -31,  1.4, 0.9, 2, 4], // 37: lower-right drooping sakura arm
            [37, 20, -31,  30, -34,  0.9, 0.8, 3, 4], // 38
            [37, 20, -31,  23, -24,  0.9, 0.7, 3, 4], // 39
            [39, 23, -24,  30, -25,  0.8, 0.7, 3, 4], // 40
          ],
          // Lacy, asymmetric sakura sprays with back-depth foliage behind branches (NO hollow ring!) & ragged feathery edges!
          lobes: [
            // Deep back lacy layers behind dark branches (gives authentic translucency while keeping dark twigs crisp in front!)
            [-33, -42, 10,  7, 22,  6, 0, -0.24],
            [-22, -53, 12,  8, 26, 17, 0, -0.22],
            [ -9, -59, 13,  9, 28, 19, 0, -0.20],
            [  6, -57, 13,  9, 28, 25, 0, -0.18],
            [ 20, -52, 12,  8, 26, 33, 0, -0.18],
            [ 32, -45, 10,  7, 22, 31, 0, -0.20],
            [ 24, -29, 10,  7, 22, 39, 0, -0.24],
            [  2, -45, 11,  8, 20, 21, 0, -0.28], // fills upper-center behind trunk fork so it's never a hollow donut!
            // Mid-canopy irregular asymmetric sprays (taller left-center crest, jagged stepped flanks, NO round balloon!)
            [-39, -43,  8,  5, 18,  6, 1, -0.06],
            [-31, -51,  9,  6, 20,  9, 1, -0.04],
            [-27, -60,  8,  6, 18, 11, 1,  0.02],
            [-19, -68,  9,  6, 22, 15, 1,  0.08], // asymmetric left-center crest!
            [ -8, -71,  9,  6, 22, 16, 1,  0.10],
            [  4, -68,  9,  6, 20, 24, 1,  0.10],
            [ 16, -63,  9,  6, 20, 26, 1,  0.12],
            [ 27, -60,  9,  6, 20, 35, 1,  0.12],
            [ 36, -52,  8,  6, 18, 32, 1,  0.10],
            [ 33, -37,  8,  5, 16, 38, 1, -0.02],
            [ 24, -26,  8,  5, 18, 40, 1, -0.10],
            [-23, -37,  8,  5, 16,  7, 1, -0.14],
            // Delicate mottled foreground highlights (compact so dark branches peek gracefully through mid-crown!)
            [-18, -62,  8,  5, 14, 14, 2,  0.14],
            [ -3, -61,  8,  5, 16, 22, 2,  0.16],
            [ 12, -55,  8,  5, 16, 26, 2,  0.18],
            [ 26, -50,  8,  5, 16, 34, 2,  0.20],
            [ 34, -44,  7,  5, 12, 31, 2,  0.14],
            [-30, -44,  7,  5, 12,  5, 2,  0.04],
            [ 21, -29,  7,  5, 12, 38, 2, -0.04],
          ],
          leafSpread: { minVx: -46, maxVx: -20, minVy: 11, maxVy: 19, swayAmp: 15 },
        },
        maple: {
          seed: 224737,
          rightInset: 70,
          bark: ['#200f09', '#3c1f13', '#653822'],
          // 8-tone luminous autumn maple palette: chestnut -> burnt sienna -> copper -> apricot -> warm gold -> pale cream
          tones: ['#682e16', '#8a411d', '#ae5826', '#cc7432', '#e29543', '#f2b65a', '#fad47d', '#ffefb8'],
          lightX: 0.16,
          lightY: -0.98,
          clusterShape: 'maple',
          spurCount: 20,
          baseCarpet: { halfW: 52, maxH: 6.2, moss: null, colors: ['#783719', '#a65024', '#cf7734', '#eaa54d', '#f8cf7a', '#ffecb7'] },
          // Sculptural gnarled bonsai-maple (~84px skeleton / ~90px total height, ~120px span) with smooth curving buttress -> 1px twigs!
          rawSegs: [
            [-1,  6,   0,  11, -11, 13.0, 9.0, 0, 0], // 0: broad sculpted bonsai root leaning right
            [ 0, 11, -11,   9, -21,  9.0, 6.6, 0, 0], // 1: smooth muscular elbow knee
            [ 1,  9, -21,  -1, -32,  6.6, 4.6, 0, 0], // 2: sweeping diagonal trunk thrusting up-left
            [ 2, -1, -32, -11, -45,  4.6, 3.0, 1, 2], // 3: continuing primary up-left spine
            [ 3,-11, -45, -19, -59,  3.0, 1.8, 2, 2], // 4
            [ 4,-19, -59, -25, -72,  1.8, 1.1, 3, 2], // 5
            [ 5,-25, -72, -31, -82,  1.0, 0.7, 3, 2], // 6
            [ 5,-25, -72, -17, -81,  1.0, 0.7, 3, 2], // 7
            // Wide sprawling lower-left horizontal bough tapering to razor-thin 1px crooked twigs (group 1)
            [ 1,  6, -23, -10, -28,  3.8, 2.4, 1, 1], // 8
            [ 8,-10, -28, -25, -32,  2.4, 1.5, 2, 1], // 9
            [ 9,-25, -32, -40, -36,  1.4, 0.9, 3, 1], // 10
            [10,-40, -36, -52, -41,  0.9, 0.7, 3, 1], // 11
            [ 9,-25, -32, -37, -28,  1.1, 0.7, 3, 1], // 12
            [12,-37, -28, -48, -30,  0.8, 0.7, 3, 1], // 13
            [ 8,-10, -28, -21, -40,  1.8, 1.1, 2, 1], // 14
            [14,-21, -40, -34, -47,  1.1, 0.8, 3, 1], // 15
            [15,-34, -47, -45, -51,  0.8, 0.7, 3, 1], // 16
            // Mid-left & upper-left angular spreading boughs (group 2)
            [ 3,-11, -45, -25, -53,  2.0, 1.2, 2, 2], // 17
            [17,-25, -53, -39, -59,  1.2, 0.8, 3, 2], // 18
            [18,-39, -59, -49, -64,  0.8, 0.7, 3, 2], // 19
            [17,-25, -53, -33, -65,  1.0, 0.7, 3, 2], // 20
            [ 4,-19, -59, -34, -67,  1.2, 0.8, 3, 2], // 21
            [21,-34, -67, -43, -71,  0.8, 0.7, 3, 2], // 22
            [ 4,-19, -59,  -9, -71,  1.2, 0.8, 3, 2], // 23
            [23, -9, -71, -12, -83,  0.8, 0.7, 3, 2], // 24
            // Central-right ascending open crown boughs (group 3)
            [ 2, -1, -32,  10, -43,  3.1, 2.0, 1, 3], // 25
            [25, 10, -43,  19, -56,  2.0, 1.2, 2, 3], // 26
            [26, 19, -56,  27, -69,  1.2, 0.8, 3, 3], // 27
            [27, 27, -69,  35, -76,  0.8, 0.7, 3, 3], // 28
            [26, 19, -56,  15, -70,  1.1, 0.8, 3, 3], // 29
            [29, 15, -70,  20, -82,  0.8, 0.7, 3, 3], // 30
            [25, 10, -43,   3, -58,  1.6, 1.0, 2, 3], // 31
            [31,  3, -58,   7, -73,  1.0, 0.7, 3, 3], // 32
            [32,  7, -73,   2, -83,  0.8, 0.7, 3, 3], // 33
            [25, 10, -43,  22, -49,  1.5, 1.0, 2, 3], // 34
            [34, 22, -49,  35, -56,  1.0, 0.7, 3, 3], // 35
            [35, 35, -56,  43, -61,  0.8, 0.7, 3, 3], // 36
            // Signature bold jutting lower-right bonsai elbow arm (group 4)
            [ 1, 10, -17,  23, -25,  4.8, 3.0, 1, 4], // 37: sculptural muscular right elbow
            [37, 23, -25,  35, -27,  2.9, 1.7, 2, 4], // 38
            [38, 35, -27,  46, -32,  1.6, 0.9, 3, 4], // 39
            [39, 46, -32,  54, -37,  0.9, 0.7, 3, 4], // 40
            [38, 35, -27,  45, -24,  1.1, 0.7, 3, 4], // 41
            [37, 23, -25,  29, -37,  1.8, 1.1, 2, 4], // 42
            [42, 29, -37,  40, -44,  1.1, 0.8, 3, 4], // 43
            [43, 40, -44,  49, -49,  0.8, 0.7, 3, 4], // 44
          ],
          // Open, jagged 5-pointed palmate maple leaf clusters with rich russet interior depth behind trunk & spiky twin-peaked top!
          lobes: [
            // Deep russet-chestnut back layers (fills behind mid-boughs so there's warm depth behind branches, NEVER an empty ring!)
            [-40, -40, 12,  7, 20, 11, 0, -0.30],
            [-25, -55, 13,  8, 24, 18, 0, -0.28],
            [ -7, -60, 14,  9, 26, 31, 0, -0.28],
            [ 14, -56, 13,  9, 24, 26, 0, -0.26],
            [ 33, -43, 12,  8, 22, 43, 0, -0.28],
            [-20, -38, 12,  7, 20,  9, 0, -0.32],
            [ 19, -37, 12,  7, 20, 42, 0, -0.30],
            [ -2, -46, 12,  7, 20, 25, 0, -0.34],
            // Mid-canopy irregular spiky maple sprays (distinct forked crown peaks, NOT a smooth dome!)
            [-47, -40,  9,  6, 18, 11, 1, -0.02],
            [-41, -55,  9,  6, 18, 19, 1,  0.04],
            [-30, -72,  9,  7, 20,  6, 1,  0.12],
            [-13, -81,  9,  7, 22, 24, 1,  0.16], // jagged left-top maple spire!
            [  3, -78,  9,  6, 20, 33, 1,  0.16],
            [ 20, -78,  9,  7, 22, 30, 1,  0.16], // jagged right-top maple spire!
            [ 33, -69,  9,  6, 18, 28, 1,  0.10],
            [ 41, -55,  9,  6, 18, 36, 1,  0.06],
            [ 46, -36,  9,  6, 18, 40, 1, -0.04],
            [-35, -31,  9,  5, 16, 13, 1, -0.10],
            // Sunlit golden-apricot foreground star-leaf clusters
            [-32, -62,  9,  6, 14, 20, 2,  0.20],
            [-12, -67,  9,  6, 16,  7, 2,  0.22],
            [ 10, -64,  9,  6, 16, 32, 2,  0.24],
            [ 27, -54,  9,  6, 14, 35, 2,  0.22],
            [ 39, -38,  9,  6, 14, 39, 2,  0.16],
            [-23, -44,  9,  6, 14, 15, 2,  0.12],
          ],
          leafSpread: { minVx: -42, maxVx: -18, minVy: 13, maxVy: 21, swayAmp: 13 },
        },
        meadow: { // 像素灌木 (Pixel Bush — clean delicate crossed twigs + craggy, jagged, asymmetric foliage!)
          seed: 350377,
          rightInset: 54,
          bark: ['#22140d', '#3f2719', '#603f2c'],
          // 8-tone high-contrast cel-shaded green palette: deep dark cavity -> forest -> olive -> chartreuse -> sunlit lime
          tones: ['#11250b', '#1a3611', '#274c17', '#38681d', '#4f8525', '#6ea42e', '#94c43c', '#c3e055'],
          lightX: 0.52,
          lightY: -0.85,
          clusterShape: 'bush',
          spurCount: 12,
          baseCarpet: { halfW: 48, maxH: 3.0, grassStrip: true, colors: ['#284714', '#426b1e', '#66962a', '#90bd3c'] },
          // Ultra-delicate crossed twin-stem shrub skeleton (thin graceful 2.2px -> 1px twigs staying neatly inside shrub contour!)
          rawSegs: [
            // Arching left-sweeping slender stem rooted right-of-center & curving left! (group 1)
            [-1,  7,   0,   3,  -7, 2.3, 1.8, 0, 1], // 0
            [ 0,  3,  -7,  -5, -13, 1.8, 1.4, 1, 1], // 1: iconic low diagonal crooked twig peeking out of dark pocket!
            [ 1, -5, -13, -15, -19, 1.4, 1.0, 1, 1], // 2
            [ 2,-15, -19, -24, -24, 1.0, 0.8, 2, 1], // 3
            [ 3,-24, -24, -31, -27, 0.8, 0.7, 3, 1], // 4
            [ 1, -5, -13, -16, -15, 1.0, 0.8, 2, 1], // 5: low far-left spreading twig
            [ 5,-16, -15, -26, -14, 0.8, 0.7, 3, 1], // 6
            [ 6,-26, -14, -32, -16, 0.7, 0.7, 3, 1], // 7
            [ 2,-15, -19, -20, -29, 1.0, 0.8, 2, 1], // 8
            [ 8,-20, -29, -26, -37, 0.8, 0.7, 3, 1], // 9
            [ 8,-20, -29, -14, -36, 0.8, 0.7, 3, 1], // 10
            // Upright crossing central slender stem rooted left-of-center! (group 2)
            [-1, -5,   0,  -4, -12, 2.1, 1.6, 0, 2], // 11
            [11, -4, -12,  -5, -25, 1.5, 1.1, 1, 2], // 12
            [12, -5, -25,  -6, -37, 1.1, 0.8, 2, 2], // 13
            [13, -6, -37, -11, -47, 0.8, 0.7, 3, 2], // 14: asymmetric left-of-center peak
            [13, -6, -37,  -2, -45, 0.8, 0.7, 3, 2], // 15
            [12, -5, -25, -14, -34, 1.0, 0.8, 2, 2], // 16
            [16,-14, -34, -19, -43, 0.8, 0.7, 3, 2], // 17
            [11, -4, -12,   4, -24, 1.2, 0.9, 1, 3], // 18: mid-right rising fork
            [18,  4, -24,   9, -35, 0.9, 0.7, 2, 3], // 19
            [19,  9, -35,  14, -42, 0.8, 0.7, 3, 3], // 20
            [19,  9, -35,   4, -42, 0.8, 0.7, 3, 3], // 21
            // Right-sweeping arching shrub twigs (group 4)
            [ 0,  3,  -7,  12, -14, 1.5, 1.1, 1, 4], // 22
            [22, 12, -14,  21, -22, 1.1, 0.8, 2, 4], // 23
            [23, 21, -22,  28, -30, 0.8, 0.7, 3, 4], // 24
            [22, 12, -14,  17, -26, 1.0, 0.8, 2, 4], // 25
            [25, 17, -26,  22, -36, 0.8, 0.7, 3, 4], // 26
            [22, 12, -14,  23, -15, 0.9, 0.7, 2, 4], // 27: low-right sprawling twig
            [27, 23, -15,  32, -13, 0.8, 0.7, 3, 4], // 28
            [28, 32, -13,  36, -15, 0.7, 0.7, 3, 4], // 29
            [23, 21, -22,  31, -23, 0.8, 0.7, 3, 4], // 30
          ],
          // Dense, craggy, asymmetric shrub tufts (tucked cleanly down to grass base, zero sticking-out twigs, dark lower-left pocket showing crooked stem!)
          lobes: [
            // Deep back interior dark-green layer (behind crossed twigs)
            [-24, -12, 12,  8, 26,  5, 0, -0.38],
            [ -7, -11, 13,  8, 26,  1, 0, -0.40],
            [ 13, -12, 13,  8, 24, 22, 0, -0.26],
            [-19, -27, 13,  9, 26,  8, 0, -0.22],
            [  1, -30, 14, 10, 28, 18, 0, -0.16],
            [ 19, -23, 12,  9, 24, 23, 0, -0.10],
            // Asymmetric craggy mid-canopy tufts (jagged left-of-center peak, stepped ragged flanks — NOT round!)
            [-30, -15,  9,  6, 20,  6, 1, -0.22],
            [-27, -27,  9,  7, 22,  9, 1, -0.06],
            [-20, -38,  8,  7, 20, 17, 1,  0.04],
            [-11, -46,  9,  7, 24, 14, 1,  0.14], // craggy left-of-center peak!
            [  0, -42,  9,  7, 22, 15, 1,  0.18],
            [ 13, -38,  9,  7, 22, 20, 1,  0.22],
            [ 23, -31,  9,  7, 22, 26, 1,  0.22],
            [ 29, -21,  8,  6, 20, 30, 1,  0.18],
            [ 33, -11,  8,  5, 18, 29, 1,  0.14],
            // Low tucked foliage hugging the grass strip cleanly across bottom
            [-25,  -4, 10,  4, 22,  5, 1, -0.42],
            [-12,  -3,  9,  4, 18,  1, 1, -0.44],
            [  4,  -4, 10,  4, 20,  0, 1, -0.34],
            [ 20,  -4, 11,  4, 22, 27, 1, -0.14],
            // Foreground leafy tufts covering upper twigs cleanly while leaving the iconic dark lower-left stem pocket peeking!
            [-12, -37,  9,  7, 20, 13, 2,  0.12],
            [  2, -34, 10,  7, 22, 19, 2,  0.22],
            [ 16, -28, 10,  7, 22, 23, 2,  0.28],
            [ 26, -16,  9,  6, 18, 28, 2,  0.24],
            [ -3, -24,  9,  6, 18, 12, 2, -0.06],
            [ 10, -17,  9,  6, 18, 22, 2,  0.04],
            [-23, -21,  8,  5, 16,  3, 2, -0.18],
            [-22,  -9,  7,  4, 12,  5, 2, -0.36],
            [ 18,  -8,  8,  4, 14, 27, 2,  0.02],
          ],
          leafSpread: { minVx: -38, maxVx: -16, minVy: 9, maxVy: 16, swayAmp: 10 },
        },
      };

      function buildPlantBlueprint(kind) {
        if (plantBlueprints[kind]) return plantBlueprints[kind];
        const spec = PLANT_SPECS[kind] || PLANT_SPECS.sakura;
        let s = spec.seed;
        const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

        // 1. Pre-compute hierarchical branch kinematics + clean outward-upward 1px forked micro-spurs (never downward/tangled!).
        const allRaw = spec.rawSegs.slice();
        const baseCount = allRaw.length;
        const spurTargets = [];
        for (let i = 0; i < baseCount; i++) {
          if (allRaw[i][7] >= 2) spurTargets.push(i);
        }
        const spurGoal = spec.spurCount || 16;
        const minSpurY = kind === 'meadow' ? -47 : kind === 'sakura' ? -69 : -80;
        const spurTips = [];
        for (let k = 0; k < spurGoal && spurTargets.length; k++) {
          const pIdx = spurTargets[Math.floor(rnd() * spurTargets.length)];
          const p = allRaw[pIdx];
          const tAttach = 0.42 + rnd() * 0.54;
          const sx = p[1] + (p[3] - p[1]) * tAttach;
          const sy = p[2] + (p[4] - p[2]) * tAttach;
          const pAng = Math.atan2(p[4] - p[2], p[3] - p[1]);
          const side = rnd() < 0.5 ? -1 : 1;
          let ang1 = pAng + side * (0.28 + rnd() * 0.36);
          // Keep botanical spurs flowing naturally upward/outward (never drooping straight down or doubling back!)
          if (Math.sin(ang1) > 0.12) ang1 = pAng - side * (0.26 + rnd() * 0.30);
          if (Math.sin(ang1) > 0.18) continue;
          const len1 = (kind === 'meadow' ? 3.5 : 4.2) + rnd() * (kind === 'meadow' ? 3.8 : 5.2);
          const mx = sx + Math.cos(ang1) * len1;
          const my = sy + Math.sin(ang1) * len1;
          if (my > (kind === 'meadow' ? -10 : -18) || my < minSpurY) continue;
          // Keep bush spurs tucked neatly inside the leafy shrub silhouette!
          if (kind === 'meadow' && Math.abs(mx) > 33) continue;
          const newIdx = allRaw.length;
          allRaw.push([pIdx, sx, sy, mx, my, 0.85, 0.7, 3, p[8]]);
          let tipIdx = newIdx, tipX = mx, tipY = my;
          if (rnd() < 0.50) {
            const ang2 = ang1 + (rnd() - 0.5) * 0.52;
            const len2 = 3.0 + rnd() * 3.8;
            const ex = mx + Math.cos(ang2) * len2;
            const ey = my + Math.sin(ang2) * len2;
            if (Math.sin(ang2) <= 0.12 && ey < (kind === 'meadow' ? -12 : -20) && ey >= minSpurY && (kind !== 'meadow' || Math.abs(ex) <= 34)) {
              const idx2 = allRaw.length;
              allRaw.push([newIdx, mx, my, ex, ey, 0.75, 0.65, 3, p[8]]);
              tipIdx = idx2; tipX = ex; tipY = ey;
            }
          }
          spurTips.push({ segIdx: tipIdx, x: tipX, y: tipY });
        }

        const segs = allRaw.map((row, idx) => {
          const [parent, x0, y0, x1, y1, w0, w1, depth, group] = row;
          const dx = x1 - x0, dy = y1 - y0;
          const len = Math.hypot(dx, dy);
          const absAng = Math.atan2(dy, dx);
          return { idx, parent, x0, y0, x1, y1, w0, w1, depth, group, len, absAng, relAng: absAng, attachT: 1 };
        });
        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          if (seg.parent >= 0) {
            const p = segs[seg.parent];
            seg.relAng = seg.absAng - p.absAng;
            const pdx = p.x1 - p.x0, pdy = p.y1 - p.y0;
            const pLen2 = pdx * pdx + pdy * pdy || 1;
            seg.attachT = clampVal(((seg.x0 - p.x0) * pdx + (seg.y0 - p.y0) * pdy) / pLen2, 0, 1);
          }
        }

        // 2. Pre-bake crisp lacy/jagged pixel-art cluster sprites (1px art grid, internal breathing holes, NEVER round blobs!)
        const makePixelSprite = (w, h, drawFn) => {
          const surf = makeSurface(w, h);
          const g = surf.getContext('2d');
          if (!g) return surf;
          g.imageSmoothingEnabled = false;
          const px = (x, y, col) => { if (x >= 0 && x < w && y >= 0 && y < h) { g.fillStyle = col; g.fillRect(x, y, 1, 1); } };
          drawFn(px, w, h);
          return surf;
        };

        // 1=deep shadow, 2=base tone, 3=lit highlight, 4=crisp sunlit edge fleck
        const TEMPLATES = {
          blossom: [
            // Feathery, broken, lacy sakura blossom clusters with notched edges & scattered 1px petal tips!
            ['..4..3...', '.33.343..', '3.2323.3.', '.22.2221.', '.12221.1.', '..1.11...', '....1....'],
            ['...4.3...', '.3.343.4.', '..32323..', '2322.221.', '.122211..', '..1.1....'],
            ['.4..3....', '..33234..', '32.23232.', '.222.211.', '..1121...', '....1....'],
            ['..3.4..', '.32333.', '2.22.21', '.1221..', '..1.1..'],
            ['.4.3..', '323.2.', '.2121.', '..1...'],
            ['.4..', '323.', '.12.', '..1.'],
          ],
          maple: [
            // Sharp 5-pointed palmate Japanese maple leaf stars with unmistakable notched clefts!
            ['....4....', '.4..34..4', '..33333..', '433223334', '..222221.', '.122.211.', '..1..1.1.', '....1....'],
            ['...4.4...', '.4.343.4.', '..33233..', '3322.233.', '.1222221.', '1.12.1.1.', '...1.1...'],
            ['....4....', '..4.34...', '.33.2334.', '43222232.', '..12.211.', '.1..21.1.', '....1....'],
            ['...4...', '.4.34.4', '..3232.', '322.211', '.1221..', '..1.1..'],
            ['..4..', '4.3.4', '.232.', '12.21', '..1..'],
            ['..4.', '4324', '.21.', '.1..'],
          ],
          bush: [
            // Craggy, serrated, pointy broadleaf bush tufts (jagged protruding tips & crisp dark shadow underside — NOT round!)
            ['..4..4...', '.334343..', '23233432.', '122233221', '.1122211.', '1.11.11..', '...1.....'],
            ['...4.4...', '.233443..', '12233332.', '.12222211', '..11211..', '..1..1...'],
            ['.4..43...', '..333443.', '2223.332.', '11222221.', '.111.21..', '..1......'],
            ['..4.4..', '.23343.', '1223321', '.11221.', '..1.1..'],
            ['.4.4..', '22343.', '11221.', '.1..1.'],
            ['.43.', '2321', '112.', '.1..'],
          ],
        };

        const tplList = TEMPLATES[spec.clusterShape] || TEMPLATES.blossom;
        const tones = spec.tones;
        const clusterSprites = []; // [toneIdx][variantIdx]
        for (let ti = 0; ti < tones.length; ti++) {
          const darkCol = tones[Math.max(0, ti - 2)];
          const midCol = tones[ti];
          const hiCol = tones[Math.min(tones.length - 1, ti + 1)];
          const specCol = tones[Math.min(tones.length - 1, ti + 2)];
          const variants = tplList.map(rows => makePixelSprite(rows[0].length, rows.length, px => {
            for (let y = 0; y < rows.length; y++) {
              const row = rows[y];
              for (let x = 0; x < row.length; x++) {
                const ch = row[x];
                if (ch === '1') px(x, y, darkCol);
                else if (ch === '2') px(x, y, midCol);
                else if (ch === '3') px(x, y, hiCol);
                else if (ch === '4') px(x, y, specCol);
              }
            }
          }));
          clusterSprites.push(variants);
        }

        // Crisp 1px-grid falling leaf/petal sprites (6x5 hero + 4x4 small speck!)
        const leafSprites = tones.map((col, ti) => {
          const hi = tones[Math.min(tones.length - 1, ti + 1)];
          const lo = tones[Math.max(0, ti - 1)];
          return [
            makePixelSprite(6, 5, px => {
              if (spec.clusterShape === 'maple') {
                px(3, 0, hi); px(1, 1, hi); px(3, 1, col); px(5, 1, hi);
                px(0, 2, hi); px(2, 2, col); px(3, 2, col); px(4, 2, lo);
                px(1, 3, col); px(2, 3, lo); px(3, 3, lo); px(4, 3, lo);
                px(2, 4, lo);
              } else if (spec.clusterShape === 'bush') {
                px(3, 0, hi); px(4, 0, hi);
                px(2, 1, hi); px(3, 1, col); px(4, 1, col);
                px(1, 2, col); px(2, 2, col); px(3, 2, lo);
                px(0, 3, lo); px(1, 3, lo); px(2, 3, lo);
              } else {
                px(1, 0, hi); px(4, 0, hi);
                px(0, 1, col); px(1, 1, hi); px(2, 1, hi); px(3, 1, col); px(4, 1, col);
                px(1, 2, col); px(2, 2, col); px(3, 2, col); px(4, 2, lo);
                px(2, 3, lo); px(3, 3, lo);
              }
            }),
            makePixelSprite(4, 4, px => {
              if (spec.clusterShape === 'maple') {
                px(2, 0, hi); px(0, 1, hi); px(1, 1, col); px(2, 1, col); px(3, 1, hi);
                px(1, 2, col); px(2, 2, lo); px(1, 3, lo);
              } else {
                px(1, 0, hi); px(2, 0, hi); px(0, 1, col); px(1, 1, hi); px(2, 1, col);
                px(1, 2, lo); px(2, 2, lo);
              }
            }),
          ];
        });

        // 3. Build airy, non-round 3-depth foliage clusters with authentic branch peek-through & zero naked outer sticks!
        const canopy = [];
        let crownMinY = -74, crownMaxY = -20, crownHalfW = 45;
        if (kind === 'meadow') { crownMinY = -50; crownMaxY = -2; crownHalfW = 37; }
        else if (kind === 'maple') { crownMinY = -85; crownMaxY = -23; crownHalfW = 55; }

        const pushCluster = (anchorSeg, lx, ly, depthTier, shadeBias, ang, rad, forceFront) => {
          if (ly > (kind === 'meadow' ? -1.5 : -4.0)) return;
          const nx = clampVal(lx / crownHalfW, -1, 1);
          const ny = clampVal((ly - (crownMinY + crownMaxY) * 0.5) / ((crownMaxY - crownMinY) * 0.5), -1, 1);
          const localDot = (Math.cos(ang) * spec.lightX + Math.sin(ang) * spec.lightY) * (0.42 + 0.58 * Math.min(1.2, rad));
          const globalDot = nx * spec.lightX * 0.44 + ny * spec.lightY * (kind === 'meadow' ? 0.66 : 0.38);
          const baseLit = kind === 'maple' ? 0.37 : kind === 'sakura' ? 0.38 : 0.40;
          const dither = (rnd() - 0.5) * (kind === 'maple' ? 0.36 : 0.34);
          const lit = clampVal(baseLit + globalDot * 0.28 + localDot * 0.38 + (shadeBias || 0) + dither, 0, 1);
          const toneIdx = clampVal(Math.round(lit * (tones.length - 1)), 0, tones.length - 1);

          const behind = forceFront ? false : (depthTier === 0 || (depthTier === 1 && toneIdx <= 2 && rnd() < (kind === 'meadow' ? 0.30 : 0.56)));
          const variant = rad > 0.70 && rnd() < 0.72
            ? (3 + Math.floor(rnd() * 3))
            : Math.floor(rnd() * Math.min(4, tplList.length));
          const distFromRoot = Math.hypot(lx, ly);

          canopy.push({
            segIdx: anchorSeg.idx,
            offX: lx - anchorSeg.x1,
            offY: ly - anchorSeg.y1,
            restX: lx,
            restY: ly,
            toneIdx,
            variant: variant % tplList.length,
            behind,
            depthTier,
            distFromRoot,
            stripOrder: clampVal((-lx + crownHalfW) / (crownHalfW * 2) * 0.36 + (distFromRoot / 100) * 0.20 + rnd() * 0.54, 0, 1.2),
            regrowOrder: clampVal((distFromRoot / 100) * 0.72 + rnd() * 0.28, 0, 1),
          });
        };

        for (let li = 0; li < spec.lobes.length; li++) {
          const [lcx, lcy, lrx, lry, count, segIdx, depthTier, shadeBias] = spec.lobes[li];
          const anchorSeg = segs[clampVal(segIdx, 0, segs.length - 1)];
          for (let k = 0; k < count; k++) {
            const ang = rnd() * Math.PI * 2;
            const warp = 1 + 0.24 * Math.sin(ang * 3 + li * 1.7) + 0.14 * Math.cos(ang * 5 - li);
            const rad = Math.pow(rnd(), 0.55) * warp;
            const lx = lcx + Math.cos(ang) * lrx * rad + (rnd() - 0.5) * 3.0;
            const ly = lcy + Math.sin(ang) * lry * rad + (rnd() - 0.5) * 2.4;

            // Keep intentional foreground windows ONLY right around main lower-middle forks (back layer still fills depth behind them!)
            if (kind === 'sakura' && depthTier > 0) {
              if (lx > -11 && lx < 10 && ly > -43 && ly < -25 && rnd() < 0.84) continue;
              if (lx > -22 && lx < -10 && ly > -48 && ly < -36 && rnd() < 0.45) continue;
            }
            if (kind === 'meadow' && depthTier > 0) {
              // Iconic lower-left dark cavity revealing the single crooked dark crossed twig!
              if (lx > -15 && lx < 3 && ly > -16 && ly < -6 && rnd() < 0.88) continue;
            }
            if (kind === 'maple' && depthTier > 0) {
              if (lx > -7 && lx < 22 && ly > -35 && ly < -16 && rnd() < 0.88) continue;
              if (lx > -20 && lx < -4 && ly > -48 && ly < -34 && rnd() < 0.52) continue;
              if (lx > 15 && lx < 31 && ly > -32 && ly < -22 && rnd() < 0.58) continue;
            }
            pushCluster(anchorSeg, lx, ly, depthTier, shadeBias, ang, rad, false);
          }
        }

        // Dress every outer twig tip & micro-spur with 2-3 tiny ragged leaf/blossom tufts so ZERO bare sticks poke outside the crown!
        const dressSegs = [];
        for (let i = 0; i < baseCount; i++) {
          if (segs[i].depth >= 3) dressSegs.push({ segIdx: i, x: segs[i].x1, y: segs[i].y1 });
        }
        for (let i = 0; i < spurTips.length; i++) dressSegs.push(spurTips[i]);
        for (let i = 0; i < dressSegs.length; i++) {
          const tip = dressSegs[i];
          const anchorSeg = segs[tip.segIdx];
          const tuftN = kind === 'meadow' ? 3 : 2;
          for (let j = 0; j < tuftN; j++) {
            const ang = rnd() * Math.PI * 2;
            const r = 1.2 + rnd() * 3.0;
            pushCluster(anchorSeg, tip.x + Math.cos(ang) * r, tip.y + Math.sin(ang) * r, 1, 0.04, ang, 0.85, true);
          }
        }

        // Sort strictly back-to-front: behind-skeleton shadow layer -> mid canopy -> foreground hero clusters!
        canopy.sort((a, b) => {
          if (a.behind !== b.behind) return a.behind ? -1 : 1;
          if (a.depthTier !== b.depthTier) return a.depthTier - b.depthTier;
          if (a.toneIdx !== b.toneIdx) return a.toneIdx - b.toneIdx;
          return a.restY - b.restY;
        });

        // 4. Pre-generate crisp 1px ground carpet / tapering grass mound anchored around (0, 0)
        const carpetPixels = [];
        const bc = spec.baseCarpet;
        if (bc.grassStrip) {
          for (let x = -bc.halfW; x <= bc.halfW; x++) {
            const u = Math.abs(x) / bc.halfW;
            const h = u < 0.42 ? 3 : u < 0.76 ? 2 : 1;
            for (let y = 0; y < h; y++) {
              const lit = clampVal(0.22 + ((x + bc.halfW) / (bc.halfW * 2)) * 0.58 + (y === 0 ? 0.14 : -0.14) + (rnd() - 0.5) * 0.18, 0, 1);
              const ci = clampVal(Math.floor(lit * bc.colors.length), 0, bc.colors.length - 1);
              carpetPixels.push({ x, y: -y, col: bc.colors[ci], static: true, front: false });
            }
          }
        } else {
          if (bc.moss) {
            for (let x = -11; x <= 13; x++) {
              if (rnd() < 0.62) carpetPixels.push({ x, y: -Math.floor(rnd() * 2), col: bc.moss[Math.floor(rnd() * bc.moss.length)], static: true, front: rnd() < 0.5 });
            }
          }
          const numCarpet = kind === 'maple' ? 280 : 145;
          for (let i = 0; i < numCarpet; i++) {
            const u = (rnd() + rnd() - 1);
            const x = Math.round(u * bc.halfW);
            const edge = Math.max(0, 1 - Math.abs(u));
            const maxY = Math.max(1, Math.round(edge * bc.maxH));
            const y = -Math.floor(rnd() * maxY);
            const shadeU = clampVal(0.25 + (-y / Math.max(1, bc.maxH)) * 0.55 + (rnd() - 0.5) * 0.35, 0, 0.99);
            const col = bc.colors[Math.floor(shadeU * bc.colors.length)];
            // Front fallen leaves overlap trunk base pixels organically!
            carpetPixels.push({ x, y, col, w: rnd() < 0.52 ? 2 : 1, static: false, front: Math.abs(x) < 16 && y >= -3 && rnd() < 0.58 });
          }
        }

        const bp = { kind, spec, segs, clusterSprites, leafSprites, canopy, carpetPixels };
        plantBlueprints[kind] = bp;
        return bp;
      }

      function initPlant(kind) {
        const bp = buildPlantBlueprint(kind);
        const n = bp.canopy.length;
        const state = new Uint8Array(n); // 0 = attached, 1 = gone, 2 = regrowing
        const prog = new Float32Array(n);
        const delay = new Float32Array(n);
        const worldX = new Float32Array(n);
        const worldY = new Float32Array(n);
        const segStartX = new Float32Array(bp.segs.length);
        const segStartY = new Float32Array(bp.segs.length);
        const segEndX = new Float32Array(bp.segs.length);
        const segEndY = new Float32Array(bp.segs.length);
        const segAng = new Float32Array(bp.segs.length);
        const groupSprings = Array.from({ length: 5 }, () => ({ off: 0, vel: 0 }));

        prog.fill(1);
        plantState = {
          kind,
          bp,
          total: n,
          attachedCount: n,
          carpetAlpha: 1,
          state,
          prog,
          delay,
          worldX,
          worldY,
          segStartX,
          segStartY,
          segEndX,
          segEndY,
          segAng,
          groupSprings,
          windBend: 0,
          windBendVel: 0,
          ambientTimer: 0.25,
          shimmerTime: 0,
        };
        plantStorm = null;
        plantLeaves = [];
        plantGround = [];
        typingBoost = 0;

        // Seed a few gentle slow drifting leaves right away so the scene feels peacefully alive on mount.
        const anchor = getPlantAnchor();
        if (spanWidth > 0) {
          computePlantKinematics(anchor.x, anchor.y);
          for (let i = 0; i < 6; i++) {
            const idx = Math.floor(Math.random() * n);
            const lf = spawnPlantLeafFromCluster(idx, false, 1);
            if (lf) {
              // Spread initial calm leaves gently across the air to the left of the plant.
              const t = Math.random() * 2.2;
              lf.x += lf.vx * t;
              lf.y = clampVal(lf.y + lf.vy * t, 14, boxOffsetY - 4);
            }
          }
        }
        notifyState();
      }

      function getPlantAnchor() {
        const spec = (plantState && plantState.bp.spec) || PLANT_SPECS[mode] || PLANT_SPECS.sakura;
        const inset = spec.rightInset || 58;
        const minX = spanOffsetX + 44;
        const maxX = Math.max(minX, spanOffsetX + spanWidth - 34);
        const x = clampVal(spanOffsetX + spanWidth - inset, minX, maxX);
        return { x, y: boxOffsetY + 0.5 };
      }

      function computePlantKinematics(anchorX, anchorY) {
        if (!plantState) return;
        const ps = plantState;
        const { segs, canopy } = ps.bp;
        const { segStartX, segStartY, segEndX, segEndY, segAng, groupSprings, worldX, worldY } = ps;
        const bend = ps.windBend; // negative = bending leftward in gale!

        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          const gOff = groupSprings[seg.group] ? groupSprings[seg.group].off : 0;
          const depthMul = seg.depth === 0 ? 0.22 : seg.depth === 1 ? 0.52 : seg.depth === 2 ? 0.82 : 1.12;
          const deltaAng = (bend * depthMul) + (gOff * (0.35 + seg.depth * 0.25));
          if (seg.parent < 0) {
            segStartX[i] = seg.x0;
            segStartY[i] = seg.y0;
            segAng[i] = seg.absAng + deltaAng;
          } else {
            const p = seg.parent;
            const t = seg.attachT;
            segStartX[i] = segStartX[p] + (segEndX[p] - segStartX[p]) * t;
            segStartY[i] = segStartY[p] + (segEndY[p] - segStartY[p]) * t;
            segAng[i] = segAng[p] + seg.relAng + deltaAng * 0.55;
          }
          segEndX[i] = segStartX[i] + Math.cos(segAng[i]) * seg.len;
          segEndY[i] = segStartY[i] + Math.sin(segAng[i]) * seg.len;
        }

        // Project every canopy cluster from its parent branch tip into canvas CSS coordinates.
        for (let i = 0; i < canopy.length; i++) {
          const c = canopy[i];
          const si = c.segIdx;
          const dAng = segAng[si] - segs[si].absAng;
          const ca = Math.cos(dAng), sa = Math.sin(dAng);
          const rx = c.offX * ca - c.offY * sa;
          const ry = c.offX * sa + c.offY * ca;
          worldX[i] = anchorX + (segEndX[si] + rx) * PLANT_PX;
          worldY[i] = anchorY + (segEndY[si] + ry) * PLANT_PX;
        }
      }

      function spawnPlantLeafFromCluster(clusterIdx, isStorm, speedScale = 1) {
        if (!plantState || plantLeaves.length >= MAX_PLANT_LEAVES) return null;
        const ps = plantState;
        const c = ps.bp.canopy[clusterIdx];
        if (!c) return null;
        const ls = ps.bp.spec.leafSpread;
        const x = ps.worldX[clusterIdx] + (Math.random() - 0.5) * 4;
        const y = ps.worldY[clusterIdx] + (Math.random() - 0.5) * 4;
        let vx, vy, swayAmp, swayFreq, spinVel;
        if (isStorm) {
          // Graceful, unhurried billowing leftward breeze (slower cinematic drift, zero streaks!)
          vx = -(74 + Math.random() * 96);
          vy = -16 + Math.random() * 34;
          swayAmp = 14 + Math.random() * 20;
          swayFreq = 2.0 + Math.random() * 2.2;
          spinVel = (Math.random() - 0.5) * 5.2;
        } else {
          // Serene slow leftward & downward drift (accelerates smoothly via typingBoost!)
          vx = (ls.minVx + Math.random() * (ls.maxVx - ls.minVx)) * speedScale;
          vy = (ls.minVy + Math.random() * (ls.maxVy - ls.minVy)) * speedScale;
          swayAmp = ls.swayAmp * (0.7 + Math.random() * 0.6);
          swayFreq = 1.2 + Math.random() * 1.4;
          spinVel = (Math.random() - 0.5) * 2.8;
        }
        const leaf = {
          x, y, vx, vy,
          toneIdx: c.toneIdx,
          sizeIdx: Math.random() < 0.62 ? 0 : 1,
          swayAmp, swayFreq,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          spinVel,
          storm: !!isStorm,
          alpha: 0.92 + Math.random() * 0.08,
          age: 0,
          maxAge: isStorm ? (3.6 + Math.random() * 1.8) : (5.5 + Math.random() * 3.0),
        };
        plantLeaves.push(leaf);
        return leaf;
      }

      function detachPlantClusters(count, isStorm) {
        if (!plantState || plantState.attachedCount <= 0) return 0;
        const ps = plantState;
        const attached = [];
        for (let i = 0; i < ps.total; i++) {
          if (ps.state[i] === 0) attached.push(i);
        }
        if (!attached.length) return 0;
        let removed = 0;
        const n = Math.min(count, attached.length);
        for (let k = 0; k < n; k++) {
          const pickIdx = Math.floor(Math.random() * attached.length);
          const ci = attached[pickIdx];
          attached[pickIdx] = attached[attached.length - 1];
          attached.pop();
          ps.state[ci] = 1;
          ps.prog[ci] = 0;
          ps.attachedCount--;
          removed++;
          spawnPlantLeafFromCluster(ci, isStorm, 1);
        }
        if (removed > 0) notifyState();
        return removed;
      }

      function triggerPlantWind() {
        if (!plantState) return;
        const ps = plantState;
        // Start graceful sustained leftward wind that bends the branches & gently billows 100% of leaves away!
        plantStorm = { elapsed: 0, duration: 3.45, stripTime: 2.05 };
        ps.windBendVel -= 2.1;
        for (let g = 0; g < ps.groupSprings.length; g++) {
          ps.groupSprings[g].vel -= 0.85 + Math.random() * 0.7;
        }
        // Lift any fallen petals/leaves resting along the input card top edge gently into the breeze!
        if (plantGround.length) {
          for (let i = 0; i < plantGround.length; i++) {
            const gp = plantGround[i];
            if (plantLeaves.length < MAX_PLANT_LEAVES) {
              plantLeaves.push({
                x: gp.x, y: boxOffsetY - 1.5 - Math.random() * 3,
                vx: -(68 + Math.random() * 90), vy: -(16 + Math.random() * 32),
                toneIdx: gp.toneIdx, sizeIdx: 1,
                swayAmp: 14, swayFreq: 2.2, phase: Math.random() * Math.PI * 2,
                rot: Math.random() * Math.PI * 2, spinVel: (Math.random() - 0.5) * 5,
                storm: true, alpha: 0.9, age: 0, maxAge: 3.5,
              });
            }
          }
          plantGround = [];
        }
        notifyState();
        startLoop();
      }

      function triggerPlantRegrow() {
        if (!plantState) return;
        const ps = plantState;
        const wasStorm = !!plantStorm;
        plantStorm = null;
        // Spring branches smoothly upright!
        ps.windBendVel += Math.max(0.8, -ps.windBend * 6.0);
        for (let g = 0; g < ps.groupSprings.length; g++) {
          ps.groupSprings[g].vel += (Math.random() - 0.5) * 0.9;
        }
        let regrewAny = false;
        const { canopy } = ps.bp;
        for (let i = 0; i < ps.total; i++) {
          if (ps.state[i] !== 0) {
            ps.state[i] = 2; // regrowing
            ps.prog[i] = 0;
            // Stagger outward from inner branches to outer crown tips (~0..280ms), matching FeralUI Grow back!
            ps.delay[i] = canopy[i].regrowOrder * 0.28;
            regrewAny = true;
          }
        }
        if (!regrewAny) {
          // Already 100% full: trigger a crisp spring-bloom pop shimmer across the canopy!
          ps.shimmerTime = 0.42;
        }
        if (regrewAny || wasStorm) notifyState();
        startLoop();
      }

      function buildGradients() {
        if (!ctx) return;
        const topY = boxOffsetY;
        const snow = ctx.createLinearGradient(0, topY - 8.5, 0, topY + 1);
        if (lightTheme) {
          snow.addColorStop(0, 'rgba(218, 235, 251, 0.92)');
          snow.addColorStop(0.45, 'rgba(203, 225, 247, 0.94)');
          snow.addColorStop(0.84, 'rgba(186, 214, 243, 0.96)');
          snow.addColorStop(1, 'rgba(162, 199, 237, 0.96)');
        } else {
          snow.addColorStop(0, '#ffffff');
          snow.addColorStop(0.48, '#edf4fc');
          snow.addColorStop(0.84, '#c6d8ec');
          snow.addColorStop(1, 'rgba(164, 188, 214, 0.62)');
        }

        const plowSnow = ctx.createLinearGradient(0, -24, 0, 2);
        if (lightTheme) {
          plowSnow.addColorStop(0, '#dcedfa');
          plowSnow.addColorStop(0.6, '#c4def6');
          plowSnow.addColorStop(1, '#a6c9ee');
        } else {
          plowSnow.addColorStop(0, '#ffffff');
          plowSnow.addColorStop(0.65, '#edf6ff');
          plowSnow.addColorStop(1, '#c8dff4');
        }

        const rain = ctx.createLinearGradient(0, topY - 6, 0, topY + 2);
        rain.addColorStop(0, 'rgba(224, 244, 255, 0.9)');
        rain.addColorStop(0.6, 'rgba(130, 198, 252, 0.72)');
        rain.addColorStop(1, 'rgba(84, 158, 235, 0.55)');

        const sakura = ctx.createLinearGradient(0, topY - 12, 0, topY + 2);
        sakura.addColorStop(0, '#ffe8f2');
        sakura.addColorStop(0.55, '#ffb8d6');
        sakura.addColorStop(1, 'rgba(224, 126, 170, 0.88)');

        const maple = ctx.createLinearGradient(0, topY - 12, 0, topY + 2);
        maple.addColorStop(0, '#ffd67a');
        maple.addColorStop(0.52, '#f27c34');
        maple.addColorStop(1, 'rgba(182, 56, 36, 0.9)');

        const grassBack = ctx.createLinearGradient(0, topY - 34, 0, topY + 2);
        grassBack.addColorStop(0, '#5ec47a');
        grassBack.addColorStop(0.6, '#368555');
        grassBack.addColorStop(1, '#23593a');

        const grassFront = ctx.createLinearGradient(0, topY - 32, 0, topY + 2);
        grassFront.addColorStop(0, '#c6f48c');
        grassFront.addColorStop(0.45, '#6cd477');
        grassFront.addColorStop(1, '#2f7a4b');

        grads = { snow, plowSnow, rain, sakura, maple, grassBack, grassFront };
      }

      /* Pre-render Antigravity-style crystalline frost needles & frost dust, clipped
         mathematically to the exact CSS border-radius + corner-shape superellipse(K)
         boundary of DSH's [data-composer-card] (DSH uses radius 28px + superellipse(1.5)). */
      function buildFrostBitmap() {
        if (boxW < 40 || boxH < 24) { frostBitmap = null; return; }
        const w = Math.ceil(boxW), h = Math.ceil(boxH);
        const surf = makeSurface(Math.max(1, Math.round(w * dpr)), Math.max(1, Math.round(h * dpr)));
        const g = surf.getContext('2d');
        if (!g) { frostBitmap = null; return; }
        g.setTransform(dpr, 0, 0, dpr, 0, 0);

        const bw = clampVal(boxBorder, 0, 3);
        const x0 = bw, y0 = bw, x1 = boxW - bw, y1 = boxH - bw;
        const iw = Math.max(10, x1 - x0), ih = Math.max(10, y1 - y0);
        const maxR = Math.min(iw, ih) * 0.5;
        const rTL = clampVal((boxRadii[0] || 16) - bw, 0, maxR);
        const rTR = clampVal((boxRadii[1] || 16) - bw, 0, maxR);
        const rBR = clampVal((boxRadii[2] || 16) - bw, 0, maxR);
        const rBL = clampVal((boxRadii[3] || 16) - bw, 0, maxR);

        // Exact CSS Borders Level 4 superellipse(K): |u|^p + |v|^p = 1 where p = 2^K (K=1 -> circle, K=1.5 -> DSH smooth corner).
        const pExp = Math.pow(2, clampVal(cornerK, 0.2, 4));
        const invP = 2 / pExp;
        const sPow = v => (v <= 0 ? 0 : Math.pow(v, invP));
        const trPt = f => {
          const t = f * Math.PI * 0.5;
          return [(x1 - rTR) + rTR * sPow(Math.sin(t)), (y0 + rTR) - rTR * sPow(Math.cos(t))];
        };
        const brPt = f => {
          const t = f * Math.PI * 0.5;
          return [(x1 - rBR) + rBR * sPow(Math.cos(t)), (y1 - rBR) + rBR * sPow(Math.sin(t))];
        };
        const blPt = f => {
          const t = f * Math.PI * 0.5;
          return [(x0 + rBL) - rBL * sPow(Math.sin(t)), (y1 - rBL) + rBL * sPow(Math.cos(t))];
        };
        const tlPt = f => {
          const t = f * Math.PI * 0.5;
          return [(x0 + rTL) - rTL * sPow(Math.cos(t)), (y0 + rTL) - rTL * sPow(Math.sin(t))];
        };

        // Clip strictly to the exact inner superellipse boundary of [data-composer-card].
        const STEPS = 18;
        g.beginPath();
        g.moveTo(x0 + rTL, y0);
        g.lineTo(x1 - rTR, y0);
        if (rTR > 0.5) for (let i = 1; i <= STEPS; i++) { const pt = trPt(i / STEPS); g.lineTo(pt[0], pt[1]); }
        g.lineTo(x1, y1 - rBR);
        if (rBR > 0.5) for (let i = 1; i <= STEPS; i++) { const pt = brPt(i / STEPS); g.lineTo(pt[0], pt[1]); }
        g.lineTo(x0 + rBL, y1);
        if (rBL > 0.5) for (let i = 1; i <= STEPS; i++) { const pt = blPt(i / STEPS); g.lineTo(pt[0], pt[1]); }
        g.lineTo(x0, y0 + rTL);
        if (rTL > 0.5) for (let i = 1; i <= STEPS; i++) { const pt = tlPt(i / STEPS); g.lineTo(pt[0], pt[1]); }
        g.closePath();
        g.clip();

        // Deterministic PRNG for organic, repeatable crystalline frost geometry.
        let seed = 48271;
        const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

        // Palette switches cleanly to icy sky-blue in light theme while keeping dark theme unchanged.
        const isLight = lightTheme;
        const needleRgb0 = isLight ? '88, 146, 210' : '226, 240, 255';
        const needleRgb1 = isLight ? '108, 162, 220' : '214, 232, 250';
        const needleRgb2 = isLight ? '138, 186, 234' : '206, 226, 248';
        const barbRgb0 = isLight ? '96, 152, 214' : '224, 238, 255';
        const barbRgb1 = isLight ? '138, 186, 234' : '210, 228, 248';
        const dustRgb = isLight ? '104, 158, 218' : '226, 240, 255';

        // Draw a delicate frost crystal needle anchored on the glass edge: crisp at root,
        // tapering smoothly to transparent at tip, with hexagonal ~56-degree side ice barbs.
        const drawNeedle = (sx, sy, angle, len, alpha, barbPairs) => {
          const effA = isLight ? Math.min(0.80, alpha * 1.62) : alpha;
          const ex = sx + Math.cos(angle) * len;
          const ey = sy + Math.sin(angle) * len;
          const grad = g.createLinearGradient(sx, sy, ex, ey);
          grad.addColorStop(0, `rgba(${needleRgb0}, ${effA.toFixed(3)})`);
          grad.addColorStop(0.65, `rgba(${needleRgb1}, ${(effA * 0.58).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${needleRgb2}, 0)`);

          // Main crystal shaft with a whisper of natural micro-bend.
          const mx = (sx + ex) * 0.5 + Math.cos(angle + Math.PI * 0.5) * (rnd() - 0.5) * 1.4;
          const my = (sy + ey) * 0.5 + Math.sin(angle + Math.PI * 0.5) * (rnd() - 0.5) * 1.4;
          g.strokeStyle = grad;
          g.lineWidth = len > 20 ? 0.9 : 0.75;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(sx, sy);
          g.quadraticCurveTo(mx, my, ex, ey);
          g.stroke();

          if (barbPairs <= 0) return;
          for (let k = 0; k < barbPairs; k++) {
            const frac = 0.24 + (k / Math.max(1, barbPairs)) * 0.58 + (rnd() - 0.5) * 0.05;
            const t = clampVal(frac, 0.16, 0.86);
            const omt = 1 - t;
            const bx = omt * omt * sx + 2 * omt * t * mx + t * t * ex;
            const by = omt * omt * sy + 2 * omt * t * my + t * t * ey;
            const baseLen = len * (0.30 - t * 0.14);
            for (const side of [-1, 1]) {
              if (k > 0 && rnd() < 0.22) continue;
              const bAng = angle + side * (0.86 + rnd() * 0.22); // ~50..62 deg hexagonal frost angle
              const bLen = Math.max(2.6, baseLen * (0.72 + rnd() * 0.52));
              const bex = bx + Math.cos(bAng) * bLen;
              const bey = by + Math.sin(bAng) * bLen;
              const bAlpha = effA * (1 - t * 0.45) * 0.82;
              const bGrad = g.createLinearGradient(bx, by, bex, bey);
              bGrad.addColorStop(0, `rgba(${barbRgb0}, ${bAlpha.toFixed(3)})`);
              bGrad.addColorStop(1, `rgba(${barbRgb1}, 0)`);
              g.strokeStyle = bGrad;
              g.lineWidth = 0.65;
              g.beginPath();
              g.moveTo(bx, by);
              g.lineTo(bex, bey);
              g.stroke();
            }
          }
        };

        // 1. Top-right corner: delicate frosted mist + exact-border rime edge sheen + intersecting crystal needles.
        const trSpanX = Math.min(188, iw * 0.30);
        const trSpanY = Math.min(82, ih * 0.78);
        const trApex = trPt(0.5);
        if (isLight) {
          g.save();
          g.translate(trApex[0], trApex[1]);
          g.scale(1, Math.max(0.25, trSpanY / Math.max(1, trSpanX)));
          const trMist = g.createRadialGradient(0, 0, 1, 0, 0, trSpanX);
          trMist.addColorStop(0, 'rgba(138, 184, 232, 0.24)');
          trMist.addColorStop(0.42, 'rgba(154, 194, 236, 0.09)');
          trMist.addColorStop(1, 'rgba(168, 204, 240, 0)');
          g.fillStyle = trMist;
          g.fillRect(-trSpanX, -trSpanX, trSpanX * 2, trSpanX * 2);
          g.restore();
        } else {
          const trMist = g.createRadialGradient(trApex[0], trApex[1], 1, trApex[0] - 8, trApex[1] + 8, trSpanX * 0.92);
          trMist.addColorStop(0, 'rgba(222, 238, 255, 0.12)');
          trMist.addColorStop(0.38, 'rgba(212, 230, 248, 0.05)');
          trMist.addColorStop(1, 'rgba(208, 226, 246, 0)');
          g.fillStyle = trMist;
          g.fillRect(x1 - trSpanX, y0, trSpanX, trSpanY);
        }

        // Whisper-thin frosted sheen tracing the exact top-right superellipse curve.
        if (rTR > 2) {
          const rimGrad = g.createRadialGradient(trApex[0], trApex[1], 1, trApex[0], trApex[1], rTR * 1.65);
          if (isLight) {
            rimGrad.addColorStop(0, 'rgba(104, 158, 218, 0.44)');
            rimGrad.addColorStop(0.65, 'rgba(128, 176, 228, 0.18)');
            rimGrad.addColorStop(1, 'rgba(144, 188, 234, 0)');
          } else {
            rimGrad.addColorStop(0, 'rgba(228, 242, 255, 0.24)');
            rimGrad.addColorStop(0.65, 'rgba(214, 232, 252, 0.10)');
            rimGrad.addColorStop(1, 'rgba(210, 228, 250, 0)');
          }
          g.strokeStyle = rimGrad;
          g.lineWidth = 1.5;
          g.beginPath();
          g.moveTo(x1 - rTR - 24, y0 + 0.5);
          g.lineTo(x1 - rTR, y0 + 0.5);
          for (let i = 1; i <= STEPS; i++) { const pt = trPt(i / STEPS); g.lineTo(pt[0], pt[1]); }
          g.lineTo(x1 - 0.5, Math.min(y1 - rBR, y0 + rTR + 22));
          g.stroke();
        }

        // Intersecting crystalline frost needles anchored MATHEMATICALLY on the exact top-right curve.
        const trCurveNeedles = [
          [0.06, Math.PI * 0.59, 34, 0.34, 3],
          [0.24, Math.PI * 0.67, 38, 0.32, 3],
          [0.48, Math.PI * 0.81, 35, 0.35, 3],
          [0.68, Math.PI * 0.89, 28, 0.30, 2],
          [0.88, Math.PI * 0.96, 22, 0.25, 2],
        ];
        for (const [f, ang, len, a, bp] of trCurveNeedles) {
          const pt = trPt(f);
          drawNeedle(pt[0], pt[1], ang, len, a, bp);
        }

        // Delicate frost needle ticks spaced organically leftward along the top edge (matches corner_tr.png).
        const topEdgeNeedles = [
          [8,   23, 0.56, 0.27, 2],
          [26,  18, 0.58, 0.23, 2],
          [48,  15, 0.54, 0.19, 1],
          [72,  13, 0.57, 0.15, 1],
          [98,  11, 0.52, 0.12, 0],
          [124,  9, 0.56, 0.09, 0],
          [152,  8, 0.53, 0.07, 0],
        ];
        for (const [dx, len, ang, a, bp] of topEdgeNeedles) {
          const nx = x1 - rTR - dx;
          if (nx > x0 + rTL + 20) drawNeedle(nx, y0, Math.PI * ang, len, a, bp);
        }

        // Subtle short frost needles descending along the right straight edge.
        const rightEdgeNeedles = [
          [9,  19, 1.01, 0.21, 1],
          [25, 14, 1.04, 0.15, 0],
          [42, 10, 1.03, 0.10, 0],
        ];
        for (const [dy, len, ang, a, bp] of rightEdgeNeedles) {
          const ny = y0 + rTR + dy;
          if (ny < y1 - rBR - 8) drawNeedle(x1, ny, Math.PI * ang, len, a, bp);
        }

        // Whisper-fine frosted dust grains clustered in top-right corner.
        for (let i = 0; i < 72; i++) {
          const d = Math.pow(rnd(), 1.55);
          const fx = x1 - 2 - d * trSpanX;
          const fy = y0 + 2 + Math.pow(rnd(), 1.45) * trSpanY;
          const a = (1 - d) * (isLight ? (0.09 + rnd() * 0.28) : (0.04 + rnd() * 0.15));
          g.fillStyle = `rgba(${dustRgb}, ${a.toFixed(3)})`;
          const sz = 0.65 + rnd() * 0.85;
          g.fillRect(fx, fy, sz, sz);
        }

        // 2. Bottom-left corner: understated crystalline ice needles anchored on exact bottom-left curve.
        const blSpanX = Math.min(88, iw * 0.16);
        const blSpanY = Math.min(58, ih * 0.62);
        const blApex = blPt(0.5);
        if (isLight) {
          g.save();
          g.translate(blApex[0], blApex[1]);
          g.scale(1, Math.max(0.25, blSpanY / Math.max(1, blSpanX)));
          const blMist = g.createRadialGradient(0, 0, 1, 0, 0, blSpanX);
          blMist.addColorStop(0, 'rgba(138, 184, 232, 0.20)');
          blMist.addColorStop(0.45, 'rgba(154, 194, 236, 0.07)');
          blMist.addColorStop(1, 'rgba(168, 204, 240, 0)');
          g.fillStyle = blMist;
          g.fillRect(-blSpanX, -blSpanX, blSpanX * 2, blSpanX * 2);
          g.restore();
        } else {
          const blMist = g.createRadialGradient(blApex[0], blApex[1], 1, blApex[0] + 6, blApex[1] - 6, blSpanX);
          blMist.addColorStop(0, 'rgba(222, 238, 255, 0.10)');
          blMist.addColorStop(0.45, 'rgba(212, 230, 248, 0.038)');
          blMist.addColorStop(1, 'rgba(208, 226, 246, 0)');
          g.fillStyle = blMist;
          g.fillRect(x0, y1 - blSpanY, blSpanX, blSpanY);
        }

        if (rBL > 2) {
          const blRim = g.createRadialGradient(blApex[0], blApex[1], 1, blApex[0], blApex[1], rBL * 1.45);
          if (isLight) {
            blRim.addColorStop(0, 'rgba(104, 158, 218, 0.38)');
            blRim.addColorStop(0.65, 'rgba(128, 176, 228, 0.15)');
            blRim.addColorStop(1, 'rgba(144, 188, 234, 0)');
          } else {
            blRim.addColorStop(0, 'rgba(226, 240, 255, 0.20)');
            blRim.addColorStop(0.65, 'rgba(214, 232, 252, 0.08)');
            blRim.addColorStop(1, 'rgba(210, 228, 250, 0)');
          }
          g.strokeStyle = blRim;
          g.lineWidth = 1.4;
          g.beginPath();
          g.moveTo(x0 + rBL + 16, y1 - 0.5);
          g.lineTo(x0 + rBL, y1 - 0.5);
          for (let i = 1; i <= STEPS; i++) { const pt = blPt(i / STEPS); g.lineTo(pt[0], pt[1]); }
          g.lineTo(x0 + 0.5, Math.max(y0 + rTL, y1 - rBL - 16));
          g.stroke();
        }

        const blCurveNeedles = [
          [0.16, -Math.PI * 0.36, 21, 0.24, 2],
          [0.46, -Math.PI * 0.23, 27, 0.28, 2],
          [0.74, -Math.PI * 0.12, 22, 0.23, 2],
        ];
        for (const [f, ang, len, a, bp] of blCurveNeedles) {
          const pt = blPt(f);
          drawNeedle(pt[0], pt[1], ang, len, a, bp);
        }
        if (x0 + rBL + 10 < x1 - rBR - 20) drawNeedle(x0 + rBL + 10, y1, -Math.PI * 0.43, 12, 0.14, 0);
        if (x0 + rBL + 28 < x1 - rBR - 20) drawNeedle(x0 + rBL + 28, y1, -Math.PI * 0.46, 9, 0.09, 0);
        if (y1 - rBL - 10 > y0 + rTL + 10) drawNeedle(x0, y1 - rBL - 10, -Math.PI * 0.06, 13, 0.15, 0);
        if (y1 - rBL - 26 > y0 + rTL + 10) drawNeedle(x0, y1 - rBL - 26, -Math.PI * 0.04, 9, 0.09, 0);

        for (let i = 0; i < 30; i++) {
          const d = Math.pow(rnd(), 1.5);
          const fx = x0 + 2 + d * blSpanX;
          const fy = y1 - 2 - Math.pow(rnd(), 1.45) * blSpanY;
          const a = (1 - d) * (isLight ? (0.08 + rnd() * 0.24) : (0.04 + rnd() * 0.13));
          g.fillStyle = `rgba(${dustRgb}, ${a.toFixed(3)})`;
          const sz = 0.65 + rnd() * 0.75;
          g.fillRect(fx, fy, sz, sz);
        }

        frostBitmap = surf;
      }

      function computeHasAcc() {
        if (isPlantMode(mode) || mode === 'rain') return true;
        if (!bins) return false;
        const th = mode === 'winter' ? 0.55 : 1.0;
        for (let i = 0; i < bins; i++) if (heights[i] > th) return true;
        return false;
      }

      function notifyState() {
        const acc = computeHasAcc();
        const busy = !!sweeper || !!plantStorm;
        const pAtt = plantState ? plantState.attachedCount : -1;
        const pTot = plantState ? plantState.total : -1;
        const pStorm = !!plantStorm;
        if (acc !== hasAccCached || busy !== busyCached || pAtt !== plantAttachedCached || pTot !== plantTotalCached || pStorm !== plantStormCached) {
          hasAccCached = acc;
          busyCached = busy;
          plantAttachedCached = pAtt;
          plantTotalCached = pTot;
          plantStormCached = pStorm;
          onStateChange({ hasAcc: acc, busy, plantAttached: pAtt, plantTotal: pTot, plantStorming: pStorm });
        }
      }

      function spawnDrop(x, y, vx, vy, r, life, variant) {
        if (dropCount >= MAX_DROPS) return;
        const i = dropCount++;
        dX[i] = x; dY[i] = y; dVx[i] = vx; dVy[i] = vy;
        dR[i] = r; dAge[i] = 0; dLife[i] = life; dVar[i] = variant || 0;
      }

      let relaxDir = false;

      function buildCapProfile() {
        capProfile = new Float32Array(bins);
        if (!bins) return;
        const p1 = Math.random() * Math.PI * 2;
        const p2 = Math.random() * Math.PI * 2;
        const p3 = Math.random() * Math.PI * 2;
        const p4 = Math.random() * Math.PI * 2;
        const taperPx = Math.min(20, Math.max(8, bins * 0.08));
        for (let i = 0; i < bins; i++) {
          const edgeDist = Math.min(i, bins - 1 - i);
          const e = Math.min(1, edgeDist / taperPx);
          const smoothEdge = e * e * (3 - 2 * e);
          const t = i / Math.max(1, bins - 1);
          const wave = 0.5
            + 0.24 * Math.sin(t * 23.0 + p1)
            + 0.16 * Math.sin(t * 53.0 + p2)
            + 0.12 * Math.sin(t * 107.0 + p3)
            + 0.08 * Math.cos(t * 189.0 + p4);
          capProfile[i] = clampVal(2.8 + wave * 5.2, 2.4, maxHeight) * smoothEdge;
        }
      }

      function createFlake(randomY) {
        const sw = spanWidth || 520;
        const topY = boxOffsetY;
        if (mode === 'rain') {
          return { x: spanOffsetX + Math.random() * (sw + 30), y: randomY ? Math.random() * topY : Math.random() * 14, len: 8 + Math.random() * 8, vx: -38 - Math.random() * 18, vy: 250 + Math.random() * 95, alpha: 0.34 + Math.random() * 0.4, deposit: 0.22 + Math.random() * 0.14 };
        }
        const layer = Math.random();
        // Serene, crisp circular snow specks; each flake visibly deposits a tiny local mound right where it lands!
        const r = layer < 0.55 ? 0.8 + Math.random() * 0.5 : layer < 0.88 ? 1.25 + Math.random() * 0.45 : 1.65 + Math.random() * 0.35;
        return { x: spanOffsetX + Math.random() * sw, y: randomY ? Math.random() * topY : Math.random() * 14, r, crystal: false, vy: 20 + r * 12 + Math.random() * 11, swayAmp: 3.5 + Math.random() * 7.5, swayFreq: 0.55 + Math.random() * 0.9, phase: Math.random() * Math.PI * 2, alpha: 0.3 + Math.random() * 0.62, deposit: 0.48 + r * 0.48 };
      }

      function seedFlakes() {
        if (isPlantMode(mode) || mode === 'rain') { flakes = []; return; }
        const sw = spanWidth || 520;
        const count = Math.min(48, Math.max(24, Math.round(sw * 0.056)));
        flakes = Array.from({ length: count }, () => createFlake(true));
      }

      function seedDusting() {
        if (!bins || isPlantMode(mode) || mode === 'rain') return;
        if (mode === 'winter') {
          // Start completely bare (0) so snow visibly builds up organically right where each flake lands!
          heights.fill(0);
          relaxSteps = 0;
          notifyState();
          return;
        }
      }

      /* ---------- Apple Weather Rain + Card-Edge Splash + Occasional Forked Lightning Engine ----------
         Models multi-depth tapered translucent raindrops colliding with the exact CSS superellipse(K)
         top contour of [data-composer-card], emitting glossy ballistic splash droplets + flattened
         micro-ripples + subtle clinging glass rim beads, and firing occasional recursive fractal
         lightning bolts with realistic double-strike flicker and feathered overhead cloud glow. */

      function cardTopContour(x) {
        const bw = clampVal(boxBorder, 0, 3);
        const left = (boxW > 0 ? boxOffsetX : spanOffsetX) + bw * 0.5;
        const width = (boxW > 0 ? boxW : spanWidth) - bw;
        const right = left + width;
        const top = boxOffsetY + bw * 0.5;
        if (x < left || x > right || width <= 8) return null;
        const maxR = Math.min(width, boxH || 80) * 0.48;
        const rTL = clampVal((boxRadii[0] || 16) - bw * 0.5, 0, maxR);
        const rTR = clampVal((boxRadii[1] || rTL) - bw * 0.5, 0, maxR);
        const pExp = Math.pow(2, clampVal(cornerK || 1, 0.2, 4));
        if (rTL > 1 && x < left + rTL) {
          const u = clampVal((left + rTL - x) / rTL, 0, 0.985);
          const up = Math.pow(u, pExp);
          const v = Math.pow(Math.max(0.0001, 1 - up), 1 / pExp);
          const y = top + rTL * (1 - v);
          // Derivative dv/du = -(u/v)^(p-1) -> dy/dx = -rTL * dv/du * (-1/rTL) = -(u/v)^(p-1)
          const slope = -Math.pow(u / Math.max(0.06, v), pExp - 1);
          const nLen = Math.hypot(slope, -1) || 1;
          return { y, nx: slope / nLen, ny: -1 / nLen, corner: -1 };
        }
        if (rTR > 1 && x > right - rTR) {
          const u = clampVal((x - (right - rTR)) / rTR, 0, 0.985);
          const up = Math.pow(u, pExp);
          const v = Math.pow(Math.max(0.0001, 1 - up), 1 / pExp);
          const y = top + rTR * (1 - v);
          const slope = Math.pow(u / Math.max(0.06, v), pExp - 1);
          const nLen = Math.hypot(slope, -1) || 1;
          return { y, nx: slope / nLen, ny: -1 / nLen, corner: 1 };
        }
        return { y: top, nx: 0, ny: -1, corner: 0 };
      }

      function resetRain() {
        rainPool.count = 0;
        rainSplash.count = 0;
        rainRipples.count = 0;
        rainRimHeat.fill(0);
        rainBeads = [];
        glassDrops = [];
        glassSpawnTimer = 0;
        rainBolts = [];
        rainFlash = 0;
        rainBoost = 0;
      }

      /* Trace exact mathematical superellipse(K) boundary of [data-composer-card] at arbitrary inset (same geometry as winter snow frost!). */
      function traceCardSuperellipse(g, inset, begin = true) {
        if (boxW < 36 || boxH < 20) return false;
        const x0 = boxOffsetX + inset, y0 = boxOffsetY + inset;
        const x1 = boxOffsetX + boxW - inset, y1 = boxOffsetY + boxH - inset;
        const iw = Math.max(10, x1 - x0), ih = Math.max(10, y1 - y0);
        const maxR = Math.min(iw, ih) * 0.5;
        const rTL = clampVal((boxRadii[0] || 16) - inset, 0, maxR);
        const rTR = clampVal((boxRadii[1] || 16) - inset, 0, maxR);
        const rBR = clampVal((boxRadii[2] || 16) - inset, 0, maxR);
        const rBL = clampVal((boxRadii[3] || 16) - inset, 0, maxR);
        const pExp = Math.pow(2, clampVal(cornerK, 0.2, 4));
        const invP = 2 / pExp;
        const sPow = v => (v <= 0 ? 0 : Math.pow(v, invP));
        const STEPS = 14;
        if (begin) g.beginPath();
        g.moveTo(x0 + rTL, y0);
        g.lineTo(x1 - rTR, y0);
        if (rTR > 0.5) {
          for (let i = 1; i <= STEPS; i++) {
            const t = (i / STEPS) * Math.PI * 0.5;
            g.lineTo((x1 - rTR) + rTR * sPow(Math.sin(t)), (y0 + rTR) - rTR * sPow(Math.cos(t)));
          }
        }
        g.lineTo(x1, y1 - rBR);
        if (rBR > 0.5) {
          for (let i = 1; i <= STEPS; i++) {
            const t = (i / STEPS) * Math.PI * 0.5;
            g.lineTo((x1 - rBR) + rBR * sPow(Math.cos(t)), (y1 - rBR) + rBR * sPow(Math.sin(t)));
          }
        }
        g.lineTo(x0 + rBL, y1);
        if (rBL > 0.5) {
          for (let i = 1; i <= STEPS; i++) {
            const t = (i / STEPS) * Math.PI * 0.5;
            g.lineTo((x0 + rBL) - rBL * sPow(Math.sin(t)), (y1 - rBL) + rBL * sPow(Math.cos(t)));
          }
        }
        g.lineTo(x0, y0 + rTL);
        if (rTL > 0.5) {
          for (let i = 1; i <= STEPS; i++) {
            const t = (i / STEPS) * Math.PI * 0.5;
            g.lineTo((x0 + rTL) - rTL * sPow(Math.cos(t)), (y0 + rTL) - rTL * sPow(Math.sin(t)));
          }
        }
        g.closePath();
        return true;
      }

      function traceInnerCardSuperellipse(g) {
        return traceCardSuperellipse(g, clampVal(boxBorder, 0, 3), true);
      }

      /* ---------- Rainbow Glow Border Engine (Google AI Mode / Line / Aceternity Cursor / Beam) ----------
         Zero ctx.filter, zero shadowBlur, zero per-frame allocations!
         Uses a 240-pt uniform arc-length superellipse(K) perimeter LUT + pre-baked 256-entry Google Rainbow
         RGB LUTs (Dark & Light) + reusable 1/4 & 1/8 mipmap OffscreenCanvases for buttery Gaussian-like bloom. */
      const GLOW_N = 240;
      function buildGlowLut(stops) {
        const lut = new Uint8Array(256 * 3);
        const n = stops.length;
        for (let i = 0; i < 256; i++) {
          const pos = (i / 256) * n;
          const idx = Math.floor(pos) % n;
          const next = (idx + 1) % n;
          const t = pos - Math.floor(pos);
          const s = t * t * (3 - 2 * t);
          const a = stops[idx], b = stops[next];
          lut[i * 3] = Math.round(a[0] + (b[0] - a[0]) * s);
          lut[i * 3 + 1] = Math.round(a[1] + (b[1] - a[1]) * s);
          lut[i * 3 + 2] = Math.round(a[2] + (b[2] - a[2]) * s);
        }
        return lut;
      }
      // Refined luxury aurora-prism palettes (silky luminance balance, restrained saturation, never garish neon!)
      const GLOW_LUT_DARK = buildGlowLut([
        [91, 155, 255],  // Soft Google Sky Blue
        [72, 206, 232],  // Glacial Cyan
        [74, 201, 133],  // Soft Emerald
        [235, 184, 82],  // Champagne Gold
        [232, 107, 107], // Dusty Coral Rose
        [167, 123, 255], // Orchid Iris Violet
      ]);
      const GLOW_LUT_LIGHT = buildGlowLut([
        [45, 114, 236],  // Refined Cobalt Blue
        [20, 158, 218],  // Crisp Cerulean Cyan
        [36, 166, 98],   // Refined Botanical Emerald
        [224, 152, 24],  // Warm Amber Gold
        [218, 72, 72],   // Refined Coral Rose
        [136, 92, 238],  // Deep Iris Violet
      ]);
      // Aceternity UI GlowingEffect exact luxury architectural palette (#dd7bbb, #d79f1e, #5a922c, #4c7894 + periwinkle bridge)
      const GLOW_LUT_ACET_DARK = buildGlowLut([
        [232, 134, 198], // Luminous #dd7bbb Dusty Magenta-Rose
        [228, 174, 46],  // Luminous #d79f1e Champagne Gold
        [116, 184, 68],  // Lifted Botanical Olive-Sage
        [102, 168, 206], // Lifted Architectural Slate-Cyan
        [152, 148, 232], // Soft Titanium Periwinkle
      ]);
      const GLOW_LUT_ACET_LIGHT = buildGlowLut([
        [212, 96, 170],  // Rich Dusty Rose-Magenta
        [206, 144, 18],  // Rich Warm Ochre Gold
        [86, 148, 42],   // Botanical Olive Green
        [64, 126, 166],  // Architectural Slate Cyan
        [114, 114, 208], // Refined Periwinkle
      ]);

      let glowPerim = null;
      let glowBloomQ = null, glowBloomQCtx = null;
      let glowBloomE = null, glowBloomECtx = null;
      let glowBloomS = null, glowBloomSCtx = null;
      const glowWBuf = new Float32Array(GLOW_N);
      const glowHBuf = new Float32Array(GLOW_N);
      const glowMBuf = new Float32Array(GLOW_N);
      const glowState = {
        phase: 0.08,
        specPhase: 0.25,
        energy: 0,
        sendPulse: 0,
        hitNormX: 0.5,
        hitRipple: 0,
        hitWake: 0,
        ptrX: -9999,
        ptrY: -9999,
        ptrActive: false,
        ptrTargetS: 0.14,
        ptrSmoothS: 0.14,
        ptrHasInit: false,
        ptrProx: 0,
        ptrProxTarget: 0,
      };

      function resetGlow() {
        glowState.energy = 0;
        glowState.sendPulse = 0;
        glowState.hitRipple = 0;
        glowState.hitWake = 0;
        glowState.ptrActive = false;
        glowState.ptrProx = 0;
        glowState.ptrProxTarget = 0;
        glowState.ptrHasInit = false;
      }

      function ensureGlowSurfaces() {
        if (!canvasW || !canvasH) return;
        const qw = Math.max(16, Math.ceil(canvasW * 0.25));
        const qh = Math.max(16, Math.ceil(canvasH * 0.25));
        if (!glowBloomQ || glowBloomQ.width !== qw || glowBloomQ.height !== qh) {
          glowBloomQ = makeSurface(qw, qh);
          glowBloomQCtx = glowBloomQ && glowBloomQ.getContext ? glowBloomQ.getContext('2d') : null;
        }
        const ew = Math.max(16, Math.ceil(canvasW * 0.125));
        const eh = Math.max(16, Math.ceil(canvasH * 0.125));
        if (!glowBloomE || glowBloomE.width !== ew || glowBloomE.height !== eh) {
          glowBloomE = makeSurface(ew, eh);
          glowBloomECtx = glowBloomE && glowBloomE.getContext ? glowBloomE.getContext('2d') : null;
        }
        const sw = Math.max(12, Math.ceil(canvasW * 0.0625));
        const sh = Math.max(12, Math.ceil(canvasH * 0.0625));
        if (!glowBloomS || glowBloomS.width !== sw || glowBloomS.height !== sh) {
          glowBloomS = makeSurface(sw, sh);
          glowBloomSCtx = glowBloomS && glowBloomS.getContext ? glowBloomS.getContext('2d') : null;
        }
      }

      function buildGlowPerimeter() {
        if (boxW < 36 || boxH < 20) { glowPerim = null; return; }
        const inset = clampVal(boxBorder, 0, 3) * 0.5;
        const x0 = boxOffsetX + inset, y0 = boxOffsetY + inset;
        const x1 = boxOffsetX + boxW - inset, y1 = boxOffsetY + boxH - inset;
        const iw = Math.max(10, x1 - x0), ih = Math.max(10, y1 - y0);
        const maxR = Math.min(iw, ih) * 0.5;
        const rTL = clampVal((boxRadii[0] || 16) - inset, 0, maxR);
        const rTR = clampVal((boxRadii[1] || 16) - inset, 0, maxR);
        const rBR = clampVal((boxRadii[2] || 16) - inset, 0, maxR);
        const rBL = clampVal((boxRadii[3] || 16) - inset, 0, maxR);
        const pExp = Math.pow(2, clampVal(cornerK, 0.2, 4));
        const invP = 2 / pExp;
        const sPow = v => (v <= 0 ? 0 : Math.pow(v, invP));

        const rawX = [], rawY = [];
        const pushPt = (x, y) => {
          const n = rawX.length;
          if (n > 0 && Math.abs(rawX[n - 1] - x) < 1e-4 && Math.abs(rawY[n - 1] - y) < 1e-4) return;
          rawX.push(x); rawY.push(y);
        };
        const pushLine = (ax, ay, bx, by, steps) => {
          for (let i = 0; i < steps; i++) {
            const t = i / steps;
            pushPt(ax + (bx - ax) * t, ay + (by - ay) * t);
          }
        };
        const CSTEPS = 20;
        // Top edge (left -> right)
        pushLine(x0 + rTL, y0, x1 - rTR, y0, 24);
        // Top-Right superellipse corner
        if (rTR > 0.5) {
          for (let i = 0; i < CSTEPS; i++) {
            const t = (i / CSTEPS) * Math.PI * 0.5;
            pushPt((x1 - rTR) + rTR * sPow(Math.sin(t)), (y0 + rTR) - rTR * sPow(Math.cos(t)));
          }
        }
        // Right edge (top -> bottom)
        pushLine(x1, y0 + rTR, x1, y1 - rBR, 10);
        // Bottom-Right corner
        if (rBR > 0.5) {
          for (let i = 0; i < CSTEPS; i++) {
            const t = (i / CSTEPS) * Math.PI * 0.5;
            pushPt((x1 - rBR) + rBR * sPow(Math.cos(t)), (y1 - rBR) + rBR * sPow(Math.sin(t)));
          }
        }
        // Bottom edge (right -> left)
        pushLine(x1 - rBR, y1, x0 + rBL, y1, 24);
        // Bottom-Left corner
        if (rBL > 0.5) {
          for (let i = 0; i < CSTEPS; i++) {
            const t = (i / CSTEPS) * Math.PI * 0.5;
            pushPt((x0 + rBL) - rBL * sPow(Math.sin(t)), (y1 - rBL) + rBL * sPow(Math.cos(t)));
          }
        }
        // Left edge (bottom -> top)
        pushLine(x0, y1 - rBL, x0, y0 + rTL, 10);
        // Top-Left corner
        if (rTL > 0.5) {
          for (let i = 0; i < CSTEPS; i++) {
            const t = (i / CSTEPS) * Math.PI * 0.5;
            pushPt((x0 + rTL) - rTL * sPow(Math.cos(t)), (y0 + rTL) - rTL * sPow(Math.sin(t)));
          }
        }

        const m = rawX.length;
        if (m < 8) { glowPerim = null; return; }
        const cum = new Float32Array(m + 1);
        let total = 0;
        for (let i = 0; i < m; i++) {
          const ni = (i + 1) % m;
          total += Math.hypot(rawX[ni] - rawX[i], rawY[ni] - rawY[i]);
          cum[i + 1] = total;
        }
        if (total < 40) { glowPerim = null; return; }

        const px = new Float32Array(GLOW_N);
        const py = new Float32Array(GLOW_N);
        const nx = new Float32Array(GLOW_N);
        const ny = new Float32Array(GLOW_N);
        const bottomW = new Float32Array(GLOW_N);
        let seg = 0;
        for (let i = 0; i < GLOW_N; i++) {
          const target = (i / GLOW_N) * total;
          while (seg < m - 1 && cum[seg + 1] < target) seg++;
          const segLen = Math.max(1e-5, cum[seg + 1] - cum[seg]);
          const f = clampVal((target - cum[seg]) / segLen, 0, 1);
          const ni = (seg + 1) % m;
          px[i] = rawX[seg] + (rawX[ni] - rawX[seg]) * f;
          py[i] = rawY[seg] + (rawY[ni] - rawY[seg]) * f;
        }
        const midY = y0 + ih * 0.54;
        for (let i = 0; i < GLOW_N; i++) {
          const ip = (i - 1 + GLOW_N) % GLOW_N;
          const inx = (i + 1) % GLOW_N;
          const tx = px[inx] - px[ip];
          const ty = py[inx] - py[ip];
          const len = Math.hypot(tx, ty) || 1;
          // Clockwise winding -> outward normal is (ty/len, -tx/len)
          nx[i] = ty / len;
          ny[i] = -tx / len;
          if (py[i] > midY && ny[i] > 0.16) {
            const raw = clampVal((ny[i] - 0.16) / 0.84, 0, 1);
            const sm = raw * raw * (3 - 2 * raw);
            bottomW[i] = Math.pow(sm, 1.55);
          } else {
            bottomW[i] = 0;
          }
        }
        glowPerim = { px, py, nx, ny, bottomW, totalLen: total, x0, y0, x1, y1, iw, ih, inset };
        ensureGlowSurfaces();
      }

      function initGlow() {
        buildGlowPerimeter();
        ensureGlowSurfaces();
        glowState.energy = 0;
        glowState.sendPulse = 0;
        glowState.hitRipple = 0;
        glowState.hitWake = 0;
        if (mode === 'glowPointer' && glowState.ptrActive) updateGlowPointerTarget();
      }

      function updateGlowPointerTarget() {
        if (!glowPerim) return;
        if (!glowState.ptrActive) {
          glowState.ptrProxTarget = 0;
          return;
        }
        const { px, py, x0, y0, x1, y1 } = glowPerim;
        const mx = glowState.ptrX, my = glowState.ptrY;
        let bestIdx = 0, bestD2 = Infinity;
        for (let i = 0; i < GLOW_N; i++) {
          const dx = px[i] - mx, dy = py[i] - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < bestD2) { bestD2 = d2; bestIdx = i; }
        }
        const s = bestIdx / GLOW_N;
        glowState.ptrTargetS = s;
        const ox = mx < x0 ? x0 - mx : mx > x1 ? mx - x1 : 0;
        const oy = my < y0 ? y0 - my : my > y1 ? my - y1 : 0;
        const distOutside = Math.hypot(ox, oy);
        const rawProx = clampVal(1 - distOutside / 128, 0, 1);
        glowState.ptrProxTarget = rawProx * (2 - rawProx);
        if (!glowState.ptrHasInit && glowState.ptrProxTarget > 0.05) {
          glowState.ptrSmoothS = s;
          glowState.ptrHasInit = true;
        }
      }

      function glowRgbaStr(lut, u, alpha, whiteMix) {
        const idx = (((u % 1) + 1) % 1 * 256) | 0;
        const o = (idx & 255) * 3;
        let r = lut[o], g = lut[o + 1], b = lut[o + 2];
        if (whiteMix > 0.005) {
          if (lightTheme) {
            // On light surfaces, lift luminosity gently toward pastel crystal without washing out to invisible white
            r = Math.round(r + (255 - r) * whiteMix * 0.58);
            g = Math.round(g + (255 - g) * whiteMix * 0.58);
            b = Math.round(b + (255 - b) * whiteMix * 0.58);
          } else {
            r = Math.round(r + (255 - r) * whiteMix);
            g = Math.round(g + (255 - g) * whiteMix);
            b = Math.round(b + (255 - b) * whiteMix);
          }
        }
        return `rgba(${r},${g},${b},${clampVal(alpha, 0, 1).toFixed(3)})`;
      }

      function stepGlow(dt) {
        if (!glowPerim && boxW >= 36 && boxH >= 20) buildGlowPerimeter();
        glowState.energy *= Math.exp(-dt * 1.4);
        glowState.sendPulse *= Math.exp(-dt * 1.25);
        glowState.hitRipple *= Math.exp(-dt * 1.7);
        glowState.hitWake *= Math.exp(-dt * 1.1);
        if (glowState.energy < 0.002) glowState.energy = 0;
        if (glowState.sendPulse < 0.002) glowState.sendPulse = 0;
        if (glowState.hitRipple < 0.002) glowState.hitRipple = 0;
        if (glowState.hitWake < 0.002) glowState.hitWake = 0;

        // Unhurried, meditative luxury motion across all 4 modes (subtle typing nudge, never hurried!)
        const speedMult = 1 + glowState.energy * 0.28 + glowState.sendPulse * 0.42;
        if (mode === 'glowOuter') {
          glowState.phase = (glowState.phase + dt * 0.042 * speedMult) % 1;
          glowState.specPhase = (glowState.specPhase + dt * 0.058 * speedMult) % 1;
        } else if (mode === 'glowLine') {
          glowState.phase = (glowState.phase + dt * 0.048 * speedMult) % 1;
          glowState.specPhase = (glowState.specPhase + dt * 0.055 * speedMult) % 1;
        } else if (mode === 'glowInner') {
          glowState.phase = (glowState.phase + dt * 0.052 * speedMult) % 1;
          glowState.specPhase = (glowState.specPhase + dt * 0.028) % 1;
        } else if (mode === 'glowPointer') {
          glowState.phase = (glowState.phase + dt * 0.026 * speedMult) % 1;
          const pTarget = glowState.ptrProxTarget;
          const pRate = pTarget > glowState.ptrProx ? 8.5 : 3.2;
          glowState.ptrProx += (pTarget - glowState.ptrProx) * (1 - Math.exp(-dt * pRate));
          if (glowState.ptrProx < 0.002 && pTarget === 0) glowState.ptrProx = 0;
          if (glowState.ptrProx > 0.03 || glowState.hitWake > 0.04) {
            // Aceternity glowing-effect smooth, unhurried silky magnetic damping
            const ds = ((glowState.ptrTargetS - glowState.ptrSmoothS + 1.5) % 1) - 0.5;
            glowState.ptrSmoothS = ((glowState.ptrSmoothS + ds * (1 - Math.exp(-dt * 6.5))) % 1 + 1) % 1;
          } else {
            glowState.ptrSmoothS = (glowState.ptrSmoothS + dt * 0.018) % 1;
            glowState.ptrTargetS = glowState.ptrSmoothS;
          }
        }
      }

      /* Connected-gradient polyline renderer along glowPerim: zero overlap beading, zero corner gaps! */
      function strokeGlowPath(g, scale, outOffset, biasY, baseWidth, widthMod, alphaScale, solidOpaque, lut) {
        if (!g || !glowPerim || typeof g.createLinearGradient !== 'function') return;
        const { px, py, nx, ny } = glowPerim;
        const STEP = 4;
        g.lineJoin = 'round';
        g.lineCap = solidOpaque ? 'round' : 'butt';
        for (let i0 = 0; i0 < GLOW_N; i0 += STEP) {
          let maxW = 0;
          for (let k = 0; k <= STEP; k++) {
            const wk = glowWBuf[(i0 + k) % GLOW_N];
            if (wk > maxW) maxW = wk;
          }
          if (maxW <= 0.008) continue;

          const iMid = (i0 + (STEP >> 1)) % GLOW_N;
          const iEnd = (i0 + STEP) % GLOW_N;
          const sx = (px[i0] + nx[i0] * outOffset) * scale;
          const sy = (py[i0] + ny[i0] * outOffset + biasY) * scale;
          const ex = (px[iEnd] + nx[iEnd] * outOffset) * scale;
          const ey = (py[iEnd] + ny[iEnd] * outOffset + biasY) * scale;
          if (Math.hypot(ex - sx, ey - sy) < 0.02) continue;

          const a0 = solidOpaque ? 1 : glowWBuf[i0] * alphaScale;
          const aM = solidOpaque ? 1 : glowWBuf[iMid] * alphaScale;
          const a1 = solidOpaque ? 1 : glowWBuf[iEnd] * alphaScale;
          const grad = g.createLinearGradient(sx, sy, ex, ey);
          grad.addColorStop(0, glowRgbaStr(lut, glowHBuf[i0], a0, glowMBuf[i0]));
          grad.addColorStop(0.5, glowRgbaStr(lut, glowHBuf[iMid], aM, glowMBuf[iMid]));
          grad.addColorStop(1, glowRgbaStr(lut, glowHBuf[iEnd], a1, glowMBuf[iEnd]));

          const wFactor = widthMod ? (0.36 + 0.64 * glowWBuf[iMid]) : 1;
          g.lineWidth = Math.max(0.55, baseWidth * wFactor * scale);
          g.strokeStyle = grad;
          g.beginPath();
          g.moveTo(sx, sy);
          for (let k = 1; k <= STEP; k++) {
            const ik = (i0 + k) % GLOW_N;
            g.lineTo((px[ik] + nx[ik] * outOffset) * scale, (py[ik] + ny[ik] * outOffset + biasY) * scale);
          }
          g.stroke();
        }
      }

      function blitGlowMipmaps(clipOuter, sAlpha, eAlpha, qAlpha) {
        if (!glowPerim) return;
        const bw = clampVal(boxBorder, 0, 3);
        ctx.save();
        if (clipOuter) {
          ctx.beginPath();
          ctx.rect(0, 0, canvasW, canvasH);
          traceCardSuperellipse(ctx, bw + 0.5, false);
          ctx.clip('evenodd');
        } else {
          if (!traceCardSuperellipse(ctx, bw, true)) { ctx.restore(); return; }
          ctx.clip();
        }
        ctx.imageSmoothingEnabled = true;
        if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
        if (glowBloomS && sAlpha > 0.005) {
          ctx.globalAlpha = clampVal(sAlpha, 0, 1);
          ctx.drawImage(glowBloomS, 0, 0, glowBloomS.width, glowBloomS.height, 0, 0, canvasW, canvasH);
        }
        if (glowBloomE && eAlpha > 0.005) {
          ctx.globalAlpha = clampVal(eAlpha, 0, 1);
          ctx.drawImage(glowBloomE, 0, 0, glowBloomE.width, glowBloomE.height, 0, 0, canvasW, canvasH);
        }
        if (glowBloomQ && qAlpha > 0.005) {
          ctx.globalAlpha = clampVal(qAlpha, 0, 1);
          ctx.drawImage(glowBloomQ, 0, 0, glowBloomQ.width, glowBloomQ.height, 0, 0, canvasW, canvasH);
        }
        ctx.restore();
      }

      function samplePerimPoint(s) {
        const { px, py, nx, ny } = glowPerim;
        const pos = (((s % 1) + 1) % 1) * GLOW_N;
        const i0 = Math.floor(pos) % GLOW_N;
        const i1 = (i0 + 1) % GLOW_N;
        const f = pos - Math.floor(pos);
        return {
          x: px[i0] + (px[i1] - px[i0]) * f,
          y: py[i0] + (py[i1] - py[i0]) * f,
          nx: nx[i0] + (nx[i1] - nx[i0]) * f,
          ny: ny[i0] + (ny[i1] - ny[i0]) * f,
        };
      }

      function drawGlow() {
        if (!glowPerim) buildGlowPerimeter();
        if (!glowPerim) return;
        ensureGlowSurfaces();
        const lut = lightTheme ? GLOW_LUT_LIGHT : GLOW_LUT_DARK;
        const bw = clampVal(boxBorder, 0, 3);
        const { px, py, bottomW, totalLen, x0, iw } = glowPerim;
        const energy = glowState.energy;
        const pulse = glowState.sendPulse;
        const boost = energy * 0.08 + pulse * 0.14;

        if (glowBloomSCtx) glowBloomSCtx.clearRect(0, 0, glowBloomS.width, glowBloomS.height);
        if (glowBloomECtx) glowBloomECtx.clearRect(0, 0, glowBloomE.width, glowBloomE.height);
        if (glowBloomQCtx) glowBloomQCtx.clearRect(0, 0, glowBloomQ.width, glowBloomQ.height);

        if (mode === 'glowOuter') {
          // 1. Refined Google AI Mode Outer Halo: serene slow flow, restrained airy mist + delicate 1.4px iridescent rim
          const breath = reduced ? 1 : (0.95 + 0.05 * Math.sin(elapsed * 0.85));
          for (let i = 0; i < GLOW_N; i++) {
            const s = i / GLOW_N;
            // Subtle organic brightness modulation around perimeter (refined, never loud flat neon!)
            const mod = 0.72 + 0.28 * Math.cos((s - glowState.specPhase) * Math.PI * 2);
            glowWBuf[i] = clampVal(mod + energy * 0.10 + pulse * 0.14, 0.58, 1);
            glowHBuf[i] = s - glowState.phase;
            const dSpec = Math.abs(((s - glowState.specPhase + 1.5) % 1) - 0.5);
            const spec = Math.pow(clampVal(1 - dSpec / 0.16, 0, 1), 2.4);
            glowMBuf[i] = spec * (lightTheme ? 0.12 : 0.22 + energy * 0.10);
          }
          if (glowBloomSCtx) strokeGlowPath(glowBloomSCtx, 0.0625, 5.5, 2.2, 22, false, 1, false, lut);
          if (glowBloomECtx) strokeGlowPath(glowBloomECtx, 0.125, 2.8, 1.0, 11.5, false, 1, false, lut);
          if (glowBloomQCtx) strokeGlowPath(glowBloomQCtx, 0.25, 1.0, 0.3, 4.8, false, 1, false, lut);
          blitGlowMipmaps(
            true,
            ((lightTheme ? 0.15 : 0.19) + boost * 0.65) * breath,
            ((lightTheme ? 0.20 : 0.25) + boost * 0.8) * breath,
            ((lightTheme ? 0.28 : 0.36) + boost) * breath
          );

          // Delicate razor-fine iridescent glass rim
          strokeGlowPath(ctx, 1, 0, 0, lightTheme ? 1.55 : 1.35, false, lightTheme ? 0.86 : 0.84, false, lut);

          // Whisper-subtle inner chamfer refraction strictly inside card
          ctx.save();
          if (traceCardSuperellipse(ctx, bw, true)) {
            ctx.clip();
            strokeGlowPath(ctx, 1, -0.9, 0, 0.9, false, lightTheme ? 0.10 : 0.14, false, lut);
          }
          ctx.restore();
          return;
        }

        if (mode === 'glowLine') {
          // 2. vue-border-beam size="line" inspired: STRICTLY INWARD-UPWARD from the bottom border (ZERO outer spill!)
          //    A slow, velvety multi-color aurora veil glides calmly along the bottom sill & radiates softly upward inside the card.
          const glideNorm = reduced ? 0.42 : (0.5 + 0.36 * Math.sin(glowState.specPhase * Math.PI * 2));
          const glideX = x0 + iw * glideNorm;
          const hitX = x0 + iw * glowState.hitNormX;
          for (let i = 0; i < GLOW_N; i++) {
            const bwgt = bottomW[i];
            if (bwgt <= 0.004) { glowWBuf[i] = 0; glowHBuf[i] = 0; glowMBuf[i] = 0; continue; }
            const normX = clampVal((px[i] - x0) / Math.max(1, iw), 0, 1);
            // Smooth gliding luminous crest (~44% width) over a whisper-quiet ambient sill shimmer
            const dxGlide = Math.abs(px[i] - glideX) / Math.max(110, iw * 0.28);
            const wave = Math.pow(clampVal(1 - dxGlide, 0, 1), 1.65);
            const dxHit = Math.abs(px[i] - hitX) / Math.max(60, iw * 0.14);
            const hitBoost = glowState.hitRipple * Math.pow(clampVal(1 - dxHit, 0, 1), 1.9) * 0.42;
            const env = clampVal(0.14 + 0.86 * wave + hitBoost + pulse * 0.28, 0, 1);
            glowWBuf[i] = bwgt * env;
            // Smooth colorful prism band spanning across the gliding bottom light wave
            glowHBuf[i] = normX * 1.15 - glowState.phase * 0.85;
            glowMBuf[i] = clampVal(Math.pow(wave, 2.6) * (lightTheme ? 0.10 : 0.22) + hitBoost * 0.24, 0, 0.32);
          }

          // Displace bloom strictly UPWARD / INWARD (-ny, negative biasY) into the card interior!
          if (glowBloomSCtx) strokeGlowPath(glowBloomSCtx, 0.0625, -8.5, -5.0, 26, true, 1, false, lut);
          if (glowBloomECtx) strokeGlowPath(glowBloomECtx, 0.125, -4.4, -2.4, 14, true, 1, false, lut);
          if (glowBloomQCtx) strokeGlowPath(glowBloomQCtx, 0.25, -1.5, -0.7, 5.8, true, 1, false, lut);

          // STRICTLY clip ALL bottom-line passes INSIDE [data-composer-card] (ZERO bleed below the card!)
          ctx.save();
          if (!traceCardSuperellipse(ctx, bw, true)) { ctx.restore(); return; }
          ctx.clip();

          ctx.imageSmoothingEnabled = true;
          if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
          if (glowBloomS) {
            ctx.globalAlpha = clampVal((lightTheme ? 0.18 : 0.25) + boost * 0.6, 0, 1);
            ctx.drawImage(glowBloomS, 0, 0, glowBloomS.width, glowBloomS.height, 0, 0, canvasW, canvasH);
          }
          if (glowBloomE) {
            ctx.globalAlpha = clampVal((lightTheme ? 0.24 : 0.32) + boost * 0.8, 0, 1);
            ctx.drawImage(glowBloomE, 0, 0, glowBloomE.width, glowBloomE.height, 0, 0, canvasW, canvasH);
          }
          if (glowBloomQ) {
            ctx.globalAlpha = clampVal((lightTheme ? 0.36 : 0.46) + boost, 0, 1);
            ctx.drawImage(glowBloomQ, 0, 0, glowBloomQ.width, glowBloomQ.height, 0, 0, canvasW, canvasH);
          }
          ctx.globalAlpha = 1;

          // Razor-fine delicate inner bottom border hairline hugging the bottom glass sill
          strokeGlowPath(ctx, 1, -0.55, 0, lightTheme ? 1.65 : 1.45, true, lightTheme ? 0.88 : 0.86, false, lut);
          ctx.restore();
          return;
        }

        if (mode === 'glowPointer') {
          // 3. Exact Aceternity UI GlowingEffect: razor-sharp 1.5px chromatic border arc following the cursor,
          //    with ZERO big outer blurry halo and ZERO glaring white dot!
          const acetLut = lightTheme ? GLOW_LUT_ACET_LIGHT : GLOW_LUT_ACET_DARK;
          const spotInt = reduced
            ? 0.92
            : clampVal(Math.max(glowState.ptrProx, 0.08 + glowState.hitWake * 0.48, pulse * 0.82), 0, 1);
          // Aceternity spread={40} aesthetic: focused ~260px smooth arc curving gracefully around corners
          const arcHalf = clampVal(138 / Math.max(200, totalLen), 0.068, 0.145);
          const focusS = glowState.ptrSmoothS;

          for (let i = 0; i < GLOW_N; i++) {
            const s = i / GLOW_N;
            const dSigned = ((s - focusS + 1.5) % 1) - 0.5;
            const d = Math.abs(dSigned);
            if (d >= arcHalf) { glowWBuf[i] = 0; glowMBuf[i] = 0; continue; }
            const t = 1 - d / arcHalf;
            // Smooth architectural fade from crisp crest to 0 at arc edges
            const env = t * t * (3 - 2 * t);
            glowWBuf[i] = Math.pow(env, 1.25);
            // Multi-stop Aceternity rose -> gold -> botanical olive -> slate cyan prism along border!
            glowHBuf[i] = dSigned * 3.45 + focusS * 1.25 - glowState.phase * 0.35;
            glowMBuf[i] = 0;
          }

          // Whisper-tight micro-sheen ONLY (~2px optical anti-aliased edge luminescence, NO puffy halo!)
          if (glowBloomQCtx && spotInt > 0.05) {
            strokeGlowPath(glowBloomQCtx, 0.25, 0, 0, 3.6, true, 1, false, acetLut);
            blitGlowMipmaps(true, 0, 0, (lightTheme ? 0.11 : 0.17) * spotInt);
          }

          // Aceternity signature: razor-sharp, surgical chromatic border stroke directly on the card contour!
          strokeGlowPath(ctx, 1, 0, 0, lightTheme ? 1.9 : 1.72, false, (lightTheme ? 0.96 : 0.96) * spotInt, false, acetLut);
          return;
        }

        if (mode === 'glowInner') {
          // 4. vue-border-beam Rotate inspired ("Build anything..."):
          //    STRICTLY INSIDE [data-composer-card], slow velvety dual opposite aurora veils
          //    bleeding ~18-26px softly inward + delicate 1.4px inner border rim (NO harsh white laser dots!).
          const head0 = glowState.phase;
          const head1 = (glowState.phase + 0.5) % 1;
          const tailFrac = 0.36;
          const leadFrac = 0.10; // Soft velvety leading ramp (never a sharp spike!)
          const baseHue = glowState.specPhase;

          for (let i = 0; i < GLOW_N; i++) {
            const s = i / GLOW_N;
            let bestW = 0, bestH = 0, bestM = 0;
            for (let b = 0; b < 2; b++) {
              const head = b === 0 ? head0 : head1;
              const behind = ((head - s) % 1 + 1) % 1;
              let w = 0, uPos = 0;
              if (behind <= tailFrac) {
                uPos = 1 - behind / tailFrac;
                const sm = uPos * uPos * (3 - 2 * uPos);
                w = Math.pow(sm, 1.25);
              } else if (1 - behind <= leadFrac) {
                uPos = 1 - (1 - behind) / leadFrac;
                const sm = uPos * uPos * (3 - 2 * uPos);
                w = sm;
              }
              if (w > bestW) {
                bestW = w;
                // Opposite serene aurora palettes: Beam 0 (cyan/sky/emerald) vs Beam 1 (orchid-violet/rose/amber)
                bestH = baseHue + b * 0.52 + (1 - uPos) * 0.34;
                bestM = Math.pow(w, 2.8) * (lightTheme ? 0.08 : 0.20 + energy * 0.08);
              }
            }
            glowWBuf[i] = bestW;
            glowHBuf[i] = bestH;
            glowMBuf[i] = bestM;
          }

          // Velvety atmospheric inward bleed (~18-26px inside edge, strictly clipped inside card!)
          if (glowBloomSCtx) strokeGlowPath(glowBloomSCtx, 0.0625, -9.5, 0, 28, true, 1, false, lut);
          if (glowBloomECtx) strokeGlowPath(glowBloomECtx, 0.125, -4.6, 0, 14.5, true, 1, false, lut);
          if (glowBloomQCtx) strokeGlowPath(glowBloomQCtx, 0.25, -1.6, 0, 5.8, true, 1, false, lut);

          ctx.save();
          if (!traceCardSuperellipse(ctx, bw, true)) { ctx.restore(); return; }
          ctx.clip();

          // Delicate quiet inner perimeter rail
          ctx.save();
          if (traceCardSuperellipse(ctx, bw + 0.75, true)) {
            ctx.strokeStyle = lightTheme ? 'rgba(100,116,139,0.10)' : 'rgba(255,255,255,0.07)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.restore();

          // Soft velvety inward aurora mist strictly inside card boundary!
          ctx.imageSmoothingEnabled = true;
          if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
          if (glowBloomS) {
            ctx.globalAlpha = clampVal((lightTheme ? 0.18 : 0.24) + boost * 0.6, 0, 1);
            ctx.drawImage(glowBloomS, 0, 0, glowBloomS.width, glowBloomS.height, 0, 0, canvasW, canvasH);
          }
          if (glowBloomE) {
            ctx.globalAlpha = clampVal((lightTheme ? 0.23 : 0.30) + boost * 0.8, 0, 1);
            ctx.drawImage(glowBloomE, 0, 0, glowBloomE.width, glowBloomE.height, 0, 0, canvasW, canvasH);
          }
          if (glowBloomQ) {
            ctx.globalAlpha = clampVal((lightTheme ? 0.34 : 0.44) + boost, 0, 1);
            ctx.drawImage(glowBloomQ, 0, 0, glowBloomQ.width, glowBloomQ.height, 0, 0, canvasW, canvasH);
          }
          ctx.globalAlpha = 1;

          // Razor-fine delicate inner perimeter beam rim (NO harsh blinding white dot!)
          strokeGlowPath(ctx, 1, -0.55, 0, lightTheme ? 1.6 : 1.4, true, lightTheme ? 0.88 : 0.86, false, lut);
          ctx.restore();
        }
      }

      /* SardineFish/raindrop-fx inspired glass-surface droplet simulator strictly scoped inside [data-composer-card]:
         - Clinging surface-tension adhesion, periodic randomMotion stick-slip sliding, organic horizontal shifting,
           velocity-coupled vertical elongation (spreadY), momentum-conserving coalescing (merge),
           shimmering trailing micro-droplets (split), and slow evaporation!
         - Spatially weighted toward the glass edges & corners (matching winter frost's non-intrusive card framing)
           with sparse light beads elsewhere so input text always stays crystal-clear. */
      function makeGlassDrop(x, y, r, isTrail = false, parentId = 0) {
        const mass = r * r;
        const d = {
          id: glassNextId++,
          x, y, r, mass,
          vy: 0, vx: 0,
          spreadX: isTrail ? 0.08 : 0.24,
          spreadY: isTrail ? (0.16 + Math.random() * 0.22) : 0.20,
          resistance: 0,
          shifting: 0,
          nextMotionAt: elapsed + 0.12 + Math.random() * 0.55,
          lastTrailX: x, lastTrailY: y,
          nextTrailDist: 5.2 + Math.random() * 5.6,
          parentId,
          isTrail,
          age: 0,
          maxAge: isTrail ? (2.8 + Math.random() * 2.4) : (10.5 + Math.random() * 12.0),
          alpha: isTrail ? (0.54 + Math.random() * 0.24) : (0.80 + Math.random() * 0.18),
        };
        randomizeGlassMotion(d);
        return d;
      }

      function randomizeGlassMotion(d) {
        const storm = rainStormMix;
        const grav = 26 + storm * 16;
        // Larger glass beads gradually overcome surface tension & glide calmly down; small dew beads cling patiently!
        const slipRadius = 1.72 - storm * 0.24;
        const maxResist = grav * (slipRadius * slipRadius) * (1.26 - storm * 0.20);
        d.resistance = d.isTrail ? (maxResist * 6.0) : (Math.random() * maxResist);
        d.shifting = (Math.random() - 0.5) * 0.22;
      }

      function pickGlassSpawnPos(fromTopX) {
        if (boxW < 40 || boxH < 24) return null;
        const bw = clampVal(boxBorder, 0, 3);
        const x0 = boxOffsetX + bw + 5, x1 = boxOffsetX + boxW - bw - 5;
        const y0 = boxOffsetY + bw + 4, y1 = boxOffsetY + boxH - bw - 6;
        const iw = Math.max(20, x1 - x0), ih = Math.max(14, y1 - y0);
        if (fromTopX !== undefined) {
          return { x: clampVal(fromTopX, x0 + 6, x1 - 6), y: y0 + Math.random() * 4.5 };
        }
        // Organic Apple Weather framing distribution (reference: winter snow frost corners & glass edges):
        // ~44% right glass side, ~28% left glass side, ~18% upper glass rim, ~10% sparse gentle mid-glass mist!
        const zone = Math.random();
        if (zone < 0.44) {
          const rightSpan = Math.min(185, iw * 0.27);
          return { x: x1 - Math.pow(Math.random(), 1.4) * rightSpan, y: y0 + Math.random() * ih * 0.86 };
        }
        if (zone < 0.72) {
          const leftSpan = Math.min(115, iw * 0.17);
          return { x: x0 + Math.pow(Math.random(), 1.4) * leftSpan, y: y0 + Math.random() * ih * 0.86 };
        }
        if (zone < 0.90) {
          return { x: x0 + Math.random() * iw, y: y0 + Math.pow(Math.random(), 1.65) * Math.min(24, ih * 0.30) };
        }
        return { x: x0 + iw * (0.16 + Math.random() * 0.68), y: y0 + Math.random() * ih * 0.72 };
      }

      function spawnGlassDrop(fromTopX, allowSlider = true) {
        if (glassDrops.length >= MAX_GLASS_DROPS || boxW < 40 || boxH < 24) return;
        const pos = pickGlassSpawnPos(fromTopX);
        if (!pos) return;
        const storm = rainStormMix;
        const sliderRoll = Math.random();
        const isBig = allowSlider && sliderRoll < (0.22 + storm * 0.16);
        // Delicate refined glass bead sizes (never bulky!)
        const r = isBig
          ? (1.65 + Math.random() * (0.72 + storm * 0.32))
          : (0.78 + Math.random() * 0.72);
        const d = makeGlassDrop(pos.x, pos.y, r, false, 0);
        // Subtle lower opacity in central typing area so prompt text always stays effortlessly legible!
        const bw = clampVal(boxBorder, 0, 3);
        const relX = (pos.x - (boxOffsetX + bw)) / Math.max(1, boxW - bw * 2);
        const relY = (pos.y - (boxOffsetY + bw)) / Math.max(1, boxH - bw * 2);
        if (relX > 0.16 && relX < 0.76 && relY > 0.22) {
          d.alpha *= 0.56;
          if (d.r > 1.75) { d.r = 1.75; d.mass = d.r * d.r; }
        }
        glassDrops.push(d);
      }

      function seedGlassDrops() {
        glassDrops = [];
        if (boxW < 40 || boxH < 24) return;
        const count = clampVal(Math.round(boxW * (0.020 + rainStormMix * 0.014)), 12, 30);
        for (let i = 0; i < count; i++) {
          spawnGlassDrop(undefined, i < Math.ceil(count * 0.28));
          const d = glassDrops[glassDrops.length - 1];
          if (d) {
            d.age = Math.random() * d.maxAge * 0.55;
            d.spreadX = 0.02;
            d.spreadY = 0.03;
          }
        }
      }

      function stepGlassDrops(dt) {
        if (boxW < 40 || boxH < 24) return;
        const storm = rainStormMix;
        const bw = clampVal(boxBorder, 0, 3);
        const x0 = boxOffsetX + bw + 3, x1 = boxOffsetX + boxW - bw - 3;
        const y0 = boxOffsetY + bw + 3, y1 = boxOffsetY + boxH - bw - 3;
        const grav = 26 + storm * 16;
        const targetCount = clampVal(Math.round(boxW * (0.022 + storm * 0.015)), 14, 34);

        // Unhurried organic glass condensation spawner
        glassSpawnTimer -= dt * (1 + storm * 1.15 + rainBoost * 0.5);
        if (glassSpawnTimer <= 0 && glassDrops.length < targetCount) {
          glassSpawnTimer = 0.42 + Math.random() * 0.55;
          spawnGlassDrop(undefined, true);
        }

        // 1. Calm stick-slip physics, subtle elongation, micro-trail shedding, natural bottom roll-off & evaporation!
        const newTrails = [];
        for (let i = glassDrops.length - 1; i >= 0; i--) {
          const d = glassDrops[i];
          d.age += dt;
          const evapRate = d.isTrail ? 0.22 : (0.08 + (d.age > d.maxAge ? 0.48 : 0));
          d.mass -= evapRate * dt;
          if (d.mass <= 0.18 || d.age > d.maxAge + 3.2 || d.y > y1 + d.r * 1.6) {
            glassDrops.splice(i, 1);
            continue;
          }
          d.r = Math.sqrt(d.mass);

          if (!d.isTrail) {
            if (elapsed >= d.nextMotionAt) {
              d.nextMotionAt = elapsed + (0.42 + Math.random() * 0.85) * (1.1 - storm * 0.25);
              randomizeGlassMotion(d);
            }
            const force = grav * d.mass - d.resistance;
            const acc = force / Math.max(0.4, d.mass);
            d.vy = clampVal(d.vy + acc * dt, 0, 32 + storm * 24);
            d.vx = d.vy * d.shifting;
            d.x = clampVal(d.x + d.vx * dt, x0 + d.r, x1 - d.r);
            d.y += d.vy * dt;

            // Gentle graceful elongation as a bead glides down the glass; relaxes back to convex pearl when clinging!
            const velSpread = 0.44 * (2 / Math.PI) * Math.atan(d.vy * 0.065);
            d.spreadY = Math.max(d.spreadY, velSpread);
            const shrink = Math.pow(0.18, dt);
            d.spreadX *= shrink;
            d.spreadY *= shrink;

            // Leave delicate dotted trail of tiny shimmering water micro-droplets behind sliding drops!
            if (d.vy > 5 && d.r >= 1.38 && d.y < y1 - 3) {
              const tdx = d.x - d.lastTrailX, tdy = d.y - d.lastTrailY;
              if (tdx * tdx + tdy * tdy >= d.nextTrailDist * d.nextTrailDist) {
                const tr = clampVal(d.r * (0.28 + Math.random() * 0.14), 0.50, 0.92);
                const trailMass = tr * tr;
                if (d.mass - trailMass > 1.05 && glassDrops.length + newTrails.length < MAX_GLASS_DROPS) {
                  d.mass -= trailMass;
                  d.r = Math.sqrt(d.mass);
                  const td = makeGlassDrop(d.x + (Math.random() - 0.5) * 0.9, d.y - d.r * 0.90, tr, true, d.id);
                  td.alpha = Math.min(d.alpha, 0.52 + Math.random() * 0.22);
                  newTrails.push(td);
                  d.lastTrailX = d.x;
                  d.lastTrailY = d.y;
                  d.nextTrailDist = 5.2 + Math.random() * 5.6;
                }
              }
            }

            // As a drop glides across the bottom superellipse rim, let it roll cleanly off the glass!
            if (d.y > y1 - d.r * 0.5) {
              d.vy = Math.max(d.vy, 10 + storm * 8);
            }
          } else {
            const shrink = Math.pow(0.28, dt);
            d.spreadX *= shrink;
            d.spreadY *= shrink;
          }
        }
        for (let k = 0; k < newTrails.length; k++) glassDrops.push(newTrails[k]);

        // 2. Coalescing (merging): when two glass beads collide, the heavier absorbs the lighter with momentum conservation!
        const n = glassDrops.length;
        for (let i = 0; i < n; i++) {
          const a = glassDrops[i];
          if (!a || a.mass <= 0) continue;
          for (let j = i + 1; j < n; j++) {
            const b = glassDrops[j];
            if (!b || b.mass <= 0) continue;
            if (a.parentId === b.id || b.parentId === a.id || (a.parentId && a.parentId === b.parentId)) continue;
            const dx = a.x - b.x, dy = a.y - b.y;
            const md = (a.r + b.r) * 0.86;
            if (dx * dx + dy * dy < md * md) {
              const big = a.mass >= b.mass ? a : b;
              const sml = a.mass >= b.mass ? b : a;
              const tot = big.mass + sml.mass;
              big.vy = (big.vy * big.mass + sml.vy * sml.mass) / tot;
              big.mass = Math.min(8.6, tot); // cap merged glass drop radius at ~2.93px so it stays refined & delicate!
              big.r = Math.sqrt(big.mass);
              big.isTrail = false;
              big.spreadX = Math.min(0.26, big.spreadX + 0.12);
              big.alpha = Math.max(big.alpha, sml.alpha);
              sml.mass = 0;
            }
          }
        }
        for (let i = glassDrops.length - 1; i >= 0; i--) {
          if (glassDrops[i].mass <= 0) glassDrops.splice(i, 1);
        }
      }

      function drawGlassDrops(isLight, flash) {
        if (!glassDrops.length || boxW < 40 || boxH < 24) return;
        ctx.save();
        if (!traceInnerCardSuperellipse(ctx)) { ctx.restore(); return; }
        ctx.clip();

        // Ultra-subtle cool glass moisture sheen in top-right & bottom-left corners (echoes winter snow frost framing!)
        const bw = clampVal(boxBorder, 0, 3);
        const x0 = boxOffsetX + bw, y0 = boxOffsetY + bw;
        const x1 = boxOffsetX + boxW - bw, y1 = boxOffsetY + boxH - bw;
        const mistA = (0.048 + rainStormMix * 0.036 + flash * 0.065);
        const sheenR = Math.min(165, boxW * 0.25);
        ctx.save();
        ctx.translate(x1, y0);
        ctx.scale(1, Math.max(0.32, (boxH * 0.78) / Math.max(1, sheenR)));
        const trG = ctx.createRadialGradient(0, 0, 1, 0, 0, sheenR);
        trG.addColorStop(0, isLight ? `rgba(136, 182, 232, ${(mistA * 1.75).toFixed(3)})` : `rgba(176, 214, 252, ${mistA.toFixed(3)})`);
        trG.addColorStop(0.55, isLight ? `rgba(154, 196, 238, ${(mistA * 0.55).toFixed(3)})` : `rgba(156, 198, 246, ${(mistA * 0.35).toFixed(3)})`);
        trG.addColorStop(1, 'rgba(156, 198, 246, 0)');
        ctx.fillStyle = trG;
        ctx.fillRect(-sheenR, -sheenR, sheenR * 2, sheenR * 2);
        ctx.restore();

        const blR = Math.min(110, boxW * 0.17);
        ctx.save();
        ctx.translate(x0, y1);
        ctx.scale(1, Math.max(0.32, (boxH * 0.62) / Math.max(1, blR)));
        const blG = ctx.createRadialGradient(0, 0, 1, 0, 0, blR);
        blG.addColorStop(0, isLight ? `rgba(136, 182, 232, ${(mistA * 1.35).toFixed(3)})` : `rgba(170, 210, 250, ${(mistA * 0.78).toFixed(3)})`);
        blG.addColorStop(0.55, isLight ? `rgba(154, 196, 238, ${(mistA * 0.42).toFixed(3)})` : `rgba(150, 194, 244, ${(mistA * 0.26).toFixed(3)})`);
        blG.addColorStop(1, 'rgba(150, 194, 244, 0)');
        ctx.fillStyle = blG;
        ctx.fillRect(-blR, -blR, blR * 2, blR * 2);
        ctx.restore();

        // Draw every clinging, sliding & trailing 3D optical convex water droplet clipped inside the card glass!
        const sprite = isLight ? glassDropSpriteLight : glassDropSpriteDark;
        for (let i = 0; i < glassDrops.length; i++) {
          const d = glassDrops[i];
          const fadeIn = d.age < 0.28 ? (d.age / 0.28) : 1;
          const fadeSmall = d.r < 0.72 ? clampVal((d.r - 0.42) / 0.30, 0, 1) : 1;
          const a = clampVal(d.alpha * fadeIn * fadeSmall * (0.92 + flash * 0.35), 0, 1);
          if (a <= 0.025) continue;
          const rw = d.r * (1 + d.spreadX) * 1.56;
          const rh = d.r * (1 + d.spreadY) * 1.56;
          ctx.globalAlpha = a;
          ctx.drawImage(sprite, d.x - rw, d.y - rh, rw * 2, rh * 2);
        }
        ctx.globalAlpha = 1;
        ctx.restore();
      }

      function rainTargetDropCount() {
        const w = boxW > 0 ? boxW : (spanWidth || 520);
        // Restrained serene drizzle (~40..62 ultra-fine vertical threads) vs crisp storm (~88..150 slanted threads)!
        const drizzleN = clampVal(Math.round(w * 0.068), 38, 62);
        const stormN = clampVal(Math.round(w * 0.148), 84, MAX_RAIN);
        return clampVal(Math.round(drizzleN + (stormN - drizzleN) * rainStormMix), 34, MAX_RAIN);
      }

      function spawnRainDropAt(i, randomY) {
        const storm = rainStormMix;
        const left = (boxW > 0 ? boxOffsetX : spanOffsetX) - (10 + storm * 22);
        const width = (boxW > 0 ? boxW : spanWidth) + (20 + storm * 68);
        const r = Math.random();
        const layer = r < (0.42 - storm * 0.05) ? 0 : r < (0.78 - storm * 0.04) ? 1 : 2;
        rainPool.layer[i] = layer;
        rainPool.x[i] = left + Math.random() * Math.max(80, width);
        rainPool.y[i] = randomY ? (Math.random() * Math.max(24, boxOffsetY)) : (-12 - Math.random() * 34);
        if (layer === 0) {
          rainPool.vy[i] = (200 + Math.random() * 54) + storm * (85 + Math.random() * 42);
          rainPool.len[i] = (11 + Math.random() * 4.5) + storm * (5.5 + Math.random() * 4.0);
          // Gossamer-slender Apple / web-weather falling rain streaks (~0.44px core width in sw=12 sprite!)
          rainPool.wTop[i] = 1.40 + storm * 0.14;
          rainPool.wBot[i] = 0;
          rainPool.alpha[i] = (0.34 + Math.random() * 0.14) + storm * 0.10;
          rainPool.slant[i] = 0.72 + Math.random() * 0.20;
        } else if (layer === 1) {
          rainPool.vy[i] = (260 + Math.random() * 64) + storm * (120 + Math.random() * 54);
          rainPool.len[i] = (14.5 + Math.random() * 5.5) + storm * (7.5 + Math.random() * 5.0);
          rainPool.wTop[i] = 1.80 + storm * 0.18;
          rainPool.wBot[i] = 0;
          rainPool.alpha[i] = (0.52 + Math.random() * 0.16) + storm * 0.12;
          rainPool.slant[i] = 0.88 + Math.random() * 0.18;
        } else {
          rainPool.vy[i] = (325 + Math.random() * 76) + storm * (160 + Math.random() * 64);
          rainPool.len[i] = (18.5 + Math.random() * 6.0) + storm * (10 + Math.random() * 6.0);
          rainPool.wTop[i] = 2.20 + storm * 0.22;
          rainPool.wBot[i] = 0;
          rainPool.alpha[i] = (0.72 + Math.random() * 0.18) + storm * 0.10;
          rainPool.slant[i] = 0.96 + Math.random() * 0.18;
        }
      }

      function spawnRainBead() {
        const left = (boxW > 0 ? boxOffsetX : spanOffsetX) + 8;
        const width = Math.max(24, (boxW > 0 ? boxW : spanWidth) - 16);
        const x = left + Math.random() * width;
        const c = cardTopContour(x);
        return {
          x,
          r: 0.85 + Math.random() * 1.10,
          alpha: 0.28 + Math.random() * 0.34,
          age: 0,
          life: 5.0 + Math.random() * 6.5,
          slideVel: c && c.corner !== 0 ? c.corner * (1.2 + Math.random() * 2.4) : 0,
        };
      }

      function initRain() {
        resetRain();
        const isStorm = rainIntensity === 'storm';
        rainStormMix = isStorm ? 1 : 0;
        const w = boxW > 0 ? boxW : (spanWidth || 520);
        const target = rainTargetDropCount();
        rainPool.count = target;
        for (let i = 0; i < target; i++) spawnRainDropAt(i, true);
        const beadCount = clampVal(Math.round(w * (isStorm ? 0.026 : 0.018)), 10, 22);
        rainBeads = Array.from({ length: beadCount }, () => {
          const b = spawnRainBead();
          b.age = Math.random() * b.life * 0.7;
          return b;
        });
        rainWind = isStorm ? (-48 - Math.random() * 14) : 0;
        rainWindTarget = rainWind;
        // Natural thunderbolts occur in storm mode (~7..14s cadence); drizzle stays serene (manual button works anytime!).
        nextLightningIn = isStorm ? (2.2 + Math.random() * 2.4) : 999;
        rainFlashX = (boxW > 0 ? boxOffsetX + boxW * 0.5 : spanOffsetX + spanWidth * 0.5);
        seedGlassDrops();
      }

      function spawnRainSplash(x, y, nx, ny, layer, boostMul = 1) {
        const storm = rainStormMix;
        const tx = -ny, ty = nx;
        // Drizzle: serene 1..2 gentle Apple micro-beads; Storm: lively 3..5 fountain droplets!
        const count = storm < 0.4
          ? (layer === 2 ? (Math.random() < 0.55 ? 2 : 1) : 1)
          : (layer === 2 ? (3 + (Math.random() < 0.55 ? 2 : 1)) : layer === 1 ? (2 + (Math.random() < 0.45 ? 1 : 0)) : 1);
        for (let k = 0; k < count; k++) {
          if (rainSplash.count >= MAX_RAIN_SPLASH) break;
          const idx = rainSplash.count++;
          const spreadDir = count === 1 ? (Math.random() - 0.5) * 1.7 : ((k / (count - 1)) * 2 - 1) + (Math.random() - 0.5) * 0.45;
          const isHighArc = storm > 0.35 && layer === 2 && k === Math.floor(count / 2) && Math.random() < 0.55;
          const sideBase = (14 + storm * 14) + Math.random() * (layer === 2 ? (24 + storm * 42) : (16 + storm * 26));
          const upBase = isHighArc
            ? (76 + Math.random() * 48)
            : ((24 + storm * 22) + Math.random() * (layer === 2 ? (34 + storm * 44) : (20 + storm * 28)));
          const sideSpd = spreadDir * sideBase * boostMul + rainWind * 0.10;
          const upSpd = upBase * boostMul;
          rainSplash.x[idx] = x + tx * spreadDir * 1.1;
          rainSplash.y[idx] = y + ny * 0.9;
          rainSplash.vx[idx] = nx * upSpd + tx * sideSpd;
          rainSplash.vy[idx] = ny * upSpd + ty * sideSpd;
          rainSplash.r[idx] = (layer === 2 ? (0.75 + Math.random() * 0.52) : (0.58 + Math.random() * 0.38)) * (0.9 + storm * 0.18);
          rainSplash.age[idx] = 0;
          rainSplash.life[idx] = (isHighArc ? 0.38 : layer === 2 ? (0.24 + storm * 0.08) : 0.19) + Math.random() * 0.12;
          rainSplash.alpha[idx] = (layer === 2 ? 0.72 : 0.52) + Math.random() * 0.22;
          rainSplash.bright[idx] = layer === 2 && k === 0 ? 1 : 0;
        }
        // Subtle Apple liquid micro-ripple right on the card top edge
        if ((layer === 2 || (layer === 1 && Math.random() < (0.45 + storm * 0.45))) && rainRipples.count < MAX_RAIN_RIPPLES) {
          const ri = rainRipples.count++;
          rainRipples.x[ri] = x;
          rainRipples.y[ri] = y;
          rainRipples.ang[ri] = Math.atan2(ty, tx);
          rainRipples.age[ri] = 0;
          rainRipples.life[ri] = (layer === 2 ? 0.24 : 0.19) + Math.random() * 0.07;
          rainRipples.maxRx[ri] = (layer === 2 ? (4.4 + storm * 2.8) : (3.2 + storm * 1.6)) + Math.random() * 2.0;
          rainRipples.crownH[ri] = storm > 0.3 ? (layer === 2 ? (2.2 + Math.random() * 1.8) : (1.1 + Math.random() * 0.9)) : (layer === 2 ? (0.9 + Math.random() * 0.7) : 0);
          rainRipples.alpha[ri] = layer === 2 ? (0.56 + storm * 0.20) : (0.36 + storm * 0.14);
        }
        // Subtle specular sheen along impacted segment of card top rim
        const left = boxW > 0 ? boxOffsetX : spanOffsetX;
        const width = boxW > 0 ? boxW : spanWidth;
        if (width > 10) {
          const bin = clampVal(Math.floor(((x - left) / width) * RAIN_RIM_BINS), 0, RAIN_RIM_BINS - 1);
          const heatAdd = (layer === 2 ? 0.30 : 0.16) * (0.72 + storm * 0.45);
          rainRimHeat[bin] = Math.min(1, rainRimHeat[bin] + heatAdd);
          if (bin > 0) rainRimHeat[bin - 1] = Math.min(1, rainRimHeat[bin - 1] + heatAdd * 0.35);
          if (bin < RAIN_RIM_BINS - 1) rainRimHeat[bin + 1] = Math.min(1, rainRimHeat[bin + 1] + heatAdd * 0.35);
        }
      }

      /* High-craft hierarchical fractal lightning generator:
         - 5-level micro-jagged sinuous plasma main trunk (32 segments, zero clunky low-poly angles!)
         - Smoothly tapered primary forks (16 segs), delicate secondary sub-forks (8 segs),
           and hairline ionized capillary filaments (4 segs) crackling off organic bends
         - Hot junction plasma nodes + top-to-bottom leader propagation timing + card-rim micro-arcs */
      function buildLightningBolt(startX, startY, endX, endY, hitCard) {
        const segs = [];
        const junctions = [];
        const rimSparks = [];

        const buildChain = (ax, ay, bx, by, disp, iter, w0, w1, tier, t0, t1) => {
          const pts = [{ x: ax, y: ay, t: t0 }, { x: bx, y: by, t: t1 }];
          let curDisp = disp;
          for (let lv = 0; lv < iter; lv++) {
            const next = [pts[0]];
            for (let i = 0; i < pts.length - 1; i++) {
              const p0 = pts[i], p1 = pts[i + 1];
              const dx = p1.x - p0.x, dy = p1.y - p0.y;
              const len = Math.hypot(dx, dy) || 1;
              // Perpendicular offset with gentle macro curve + sharp high-frequency electrical micro-kinks!
              const nx = -dy / len, ny = dx / len;
              const jitter = (Math.random() - 0.5) * curDisp;
              const mx = (p0.x + p1.x) * 0.5 + nx * jitter;
              const my = (p0.y + p1.y) * 0.5 + ny * jitter * 0.38;
              next.push({ x: mx, y: my, t: (p0.t + p1.t) * 0.5 }, p1);
            }
            pts.length = 0;
            for (let k = 0; k < next.length; k++) pts.push(next[k]);
            curDisp *= lv === 0 ? 0.56 : 0.54;
          }
          const n = pts.length - 1;
          const out = [];
          for (let i = 0; i < n; i++) {
            const f = (i + 0.5) / n;
            const w = w0 + (w1 - w0) * Math.pow(f, 0.85);
            const seg = { x0: pts[i].x, y0: pts[i].y, x1: pts[i + 1].x, y1: pts[i + 1].y, w, tier, t0: pts[i].t, t1: pts[i + 1].t };
            segs.push(seg);
            out.push(seg);
          }
          return out;
        };

        const spanH = Math.max(48, Math.abs(endY - startY));
        // Subtle natural S-sweep intermediate waypoint so main trunk flows organically like a real sky bolt!
        const midY = startY + spanH * (0.44 + Math.random() * 0.14);
        const midX = (startX + endX) * 0.5 + (Math.random() - 0.5) * 26;
        const upper = buildChain(startX, startY, midX, midY, Math.max(14, spanH * 0.22), 4, 1.05, 0.88, 0, 0, 0.50);
        const lower = buildChain(midX, midY, endX, endY, Math.max(14, spanH * 0.20), 4, 0.88, hitCard ? 0.70 : 0.26, 0, 0.50, 1.0);
        const trunk = upper.concat(lower);

        // 4..6 graceful tapered primary forks (tier 1) + delicate secondary forks (tier 2) + hairline capillary filaments (tier 3)
        const primaryCount = 4 + (Math.random() < 0.55 ? 2 : 1);
        const usedSlots = new Set();
        for (let b = 0; b < primaryCount; b++) {
          const frac = 0.14 + (b / primaryCount) * 0.64 + (Math.random() - 0.5) * 0.07;
          const slot = clampVal(Math.floor(frac * trunk.length), 3, trunk.length - 4);
          if (usedSlots.has(slot)) continue;
          usedSlots.add(slot);
          const origin = trunk[slot];
          const side = (b % 2 === 0 ? 1 : -1) * (Math.random() < 0.86 ? 1 : -1);
          const remY = Math.max(18, boxOffsetY - 4 - origin.y0);
          const brLenY = remY * (0.36 + Math.random() * 0.42);
          // Graceful wider outward fork fan (28..52 deg) so primary branches separate cleanly from the trunk!
          const brLenX = side * (24 + Math.random() * 44) * (0.75 + (1 - frac) * 0.45);
          const bx1 = origin.x0 + brLenX;
          const by1 = Math.min(boxOffsetY - 3, origin.y0 + brLenY);
          const bDist = Math.hypot(bx1 - origin.x0, by1 - origin.y0);
          const startW = origin.w * (0.48 + Math.random() * 0.14);
          const branchSegs = buildChain(origin.x0, origin.y0, bx1, by1, Math.max(9, bDist * 0.25), 4, startW, 0.08, 1, origin.t0, Math.min(1, origin.t0 + 0.34));
          if (b < 4) {
            junctions.push({ x: origin.x0, y: origin.y0, r: 5.5 + origin.w * 4.2, t: origin.t0 });
          }

          // Secondary sub-forks (tier 2) splitting off each primary fork
          const subCount = Math.random() < 0.72 ? 2 : 1;
          for (let s = 0; s < subCount; s++) {
            const sIdx = clampVal(Math.floor((0.26 + s * 0.34 + Math.random() * 0.14) * branchSegs.length), 2, branchSegs.length - 3);
            const sp = branchSegs[sIdx];
            if (!sp) continue;
            const sSide = Math.random() < 0.65 ? side : -side;
            const sLenY = Math.max(8, brLenY * (0.28 + Math.random() * 0.24));
            const sLenX = sSide * (8 + Math.random() * 18);
            const sx1 = sp.x0 + sLenX;
            const sy1 = Math.min(boxOffsetY - 3, sp.y0 + sLenY);
            const sDist = Math.hypot(sx1 - sp.x0, sy1 - sp.y0);
            const subSegs = buildChain(sp.x0, sp.y0, sx1, sy1, Math.max(5, sDist * 0.28), 3, sp.w * 0.62, 0.05, 2, sp.t0, Math.min(1, sp.t0 + 0.22));
            // Hairline capillary tip filament (tier 3)
            if (Math.random() < 0.7 && subSegs.length > 3) {
              const cp = subSegs[Math.floor(subSegs.length * 0.45)];
              const cSide = -sSide;
              const cx1 = cp.x0 + cSide * (5 + Math.random() * 10);
              const cy1 = Math.min(boxOffsetY - 2, cp.y0 + 5 + Math.random() * 10);
              buildChain(cp.x0, cp.y0, cx1, cy1, 4.5, 2, cp.w * 0.62, 0.04, 3, cp.t0, Math.min(1, cp.t0 + 0.16));
            }
          }
        }

        // Delicate high-voltage hairline electrical wisps crackling right off the main channel bends!
        const wispCount = 5 + Math.floor(Math.random() * 4);
        for (let wi = 0; wi < wispCount; wi++) {
          const wSlot = clampVal(Math.floor((0.15 + Math.random() * 0.75) * trunk.length), 2, trunk.length - 2);
          const wp = trunk[wSlot];
          const wSide = Math.random() < 0.5 ? 1 : -1;
          const wx1 = wp.x0 + wSide * (7 + Math.random() * 15);
          const wy1 = Math.min(boxOffsetY - 3, wp.y0 + 6 + Math.random() * 14);
          buildChain(wp.x0, wp.y0, wx1, wy1, 5.5, 2, 0.22, 0.04, 3, wp.t0, Math.min(1, wp.t0 + 0.14));
        }

        // Skimming miniature electric surface arcs right along the card top contour when bolt hits the card!
        if (hitCard) {
          const sparkCount = 2 + (Math.random() < 0.5 ? 2 : 0);
          for (let k = 0; k < sparkCount; k++) {
            const dir = k % 2 === 0 ? 1 : -1;
            const reach = 10 + Math.random() * 16;
            const steps = 4;
            const pts = [{ x: endX, y: endY }];
            for (let s = 1; s <= steps; s++) {
              const px = endX + dir * (reach * (s / steps));
              const cc = cardTopContour(px);
              const py = cc ? (cc.y - 1.2 - Math.random() * 2.8) : (endY - Math.random() * 2.5);
              pts.push({ x: px, y: py });
            }
            rimSparks.push(pts);
          }
        }

        return {
          segs,
          junctions,
          rimSparks,
          x: startX,
          endX,
          endY,
          hitCard,
          age: 0,
          duration: 0.58 + Math.random() * 0.16,
          flashPeak: hitCard ? 0.96 : 0.82,
        };
      }

      function triggerLightning(manual = false) {
        if (mode !== 'rain' || reduced || spanWidth <= 0) return;
        const left = boxW > 0 ? boxOffsetX : spanOffsetX;
        const width = boxW > 0 ? boxW : spanWidth;
        const topY = boxOffsetY;
        const startX = left + width * (0.16 + Math.random() * 0.68);
        const hitCard = manual ? (Math.random() < 0.72) : (Math.random() < 0.48);
        const endX = clampVal(startX + (Math.random() - 0.5) * 68, left + 22, left + width - 22);
        const contour = hitCard ? cardTopContour(endX) : null;
        const endY = contour ? (contour.y - 1) : Math.max(58, topY - 10 - Math.random() * 22);
        const bolt = buildLightningBolt(startX, 0, endX, endY, !!contour);
        rainBolts.push(bolt);
        if (rainBolts.length > 2) rainBolts.shift();
        rainFlashX = (startX + endX) * 0.5;
        rainFlash = Math.max(rainFlash, bolt.flashPeak);
        if (rainStormMix > 0.35 || manual) {
          rainBoost = Math.min(1, rainBoost + (manual ? 0.38 : 0.22));
        }
        if (contour) {
          spawnRainSplash(endX, contour.y, contour.nx, contour.ny, 2, 1.32);
        }
        nextLightningIn = rainIntensity === 'storm' ? (7.5 + Math.random() * 7.5) : 999;
        startLoop();
      }

      function lightningEnvelope(bolt) {
        const t = bolt.age;
        if (t < 0 || t >= bolt.duration) return { trunk: 0, branch: 0, cap: 0, reveal: 0, cool: 0 };
        // 1. Progressive 48ms stepped-leader crackle-down from cloud top!
        if (t < 0.048) {
          const r = t / 0.048;
          return { trunk: 0.75 + 0.25 * r, branch: 0.62 + 0.30 * r, cap: 0.55, reveal: r, cool: 0 };
        }
        // 2. Blazing primary return stroke (100% peak plasma white!)
        if (t < 0.110) {
          return { trunk: 1.0, branch: 0.96, cap: 0.85, reveal: 1.0, cool: 0 };
        }
        // 3. Brief dramatic dark ionization dip (branches dim faster than hot main channel)
        if (t < 0.172) {
          const p = (t - 0.110) / 0.062;
          const v = 0.20 + 0.08 * Math.sin(p * Math.PI);
          return { trunk: v, branch: v * 0.45, cap: v * 0.22, reveal: 1.0, cool: 0.35 };
        }
        // 4. Crisp secondary restrike pulsing down the ionized channel!
        if (t < 0.245) {
          const p = (t - 0.172) / 0.073;
          const v = 0.90 * (1 - p * 0.22);
          return { trunk: v, branch: v * 0.72, cap: v * 0.42, reveal: 1.0, cool: 0.12 };
        }
        // 5. Silky ionized lavender-blue afterglow cooling cleanly into storm mist
        const tail = (t - 0.245) / Math.max(0.06, bolt.duration - 0.245);
        const fade = Math.pow(1 - tail, 2.0);
        return { trunk: fade * 0.56, branch: fade * 0.32, cap: fade * 0.14, reveal: 1.0, cool: 0.35 + tail * 0.65 };
      }

      function stepRain(dt) {
        if (spanWidth <= 0) return;
        const left = boxW > 0 ? boxOffsetX : spanOffsetX;
        const width = boxW > 0 ? boxW : spanWidth;
        const right = left + width;
        const topY = boxOffsetY;

        // Smooth live morph between serene vertical Drizzle (0) and dramatic slanted Storm (1)!
        const targetMix = rainIntensity === 'storm' ? 1 : 0;
        if (Math.abs(targetMix - rainStormMix) > 0.002) {
          rainStormMix += (targetMix - rainStormMix) * Math.min(1, dt * 3.4);
        } else {
          rainStormMix = targetMix;
        }
        const storm = rainStormMix;

        // Dynamically adjust active raindrop count smoothly without visual popping!
        const desiredCount = rainTargetDropCount();
        if (rainPool.count < desiredCount) {
          const add = Math.min(desiredCount - rainPool.count, Math.max(1, Math.ceil(dt * 95)));
          for (let k = 0; k < add; k++) {
            spawnRainDropAt(rainPool.count++, false);
          }
        } else if (rainPool.count > desiredCount) {
          const remove = Math.min(rainPool.count - desiredCount, Math.max(1, Math.ceil(dt * 85)));
          rainPool.count = Math.max(desiredCount, rainPool.count - remove);
        }

        // Smooth decay of typing/squall boost + vertical calm wind (drizzle) vs gusting slant (storm)
        rainBoost *= Math.pow(0.32, dt);
        if (rainBoost < 0.004) rainBoost = 0;
        if (storm < 0.05) {
          // Pure Apple light rain: straight vertical descent!
          rainWindTarget = 0;
        } else if (Math.random() < dt * 0.28) {
          rainWindTarget = (-44 - Math.random() * 28) * storm;
        } else if (storm < 0.98) {
          rainWindTarget = -54 * storm;
        }
        rainWind += (rainWindTarget - rainWind) * Math.min(1, dt * 2.4);

        // Occasional natural lightning ONLY in storm mode (drizzle stays tranquil; manual button always works!)
        if (!reduced && rainIntensity === 'storm') {
          nextLightningIn -= dt;
          if (nextLightningIn <= 0) {
            triggerLightning(false);
          }
        }

        // Update active lightning bolts + atmospheric sheet flash
        let maxBoltGlow = 0;
        for (let i = rainBolts.length - 1; i >= 0; i--) {
          const b = rainBolts[i];
          b.age += dt;
          if (b.age >= b.duration) {
            rainBolts.splice(i, 1);
            continue;
          }
          const env = lightningEnvelope(b);
          const g = env.trunk * b.flashPeak;
          if (g > maxBoltGlow) maxBoltGlow = g;
        }
        if (maxBoltGlow > rainFlash) {
          rainFlash = maxBoltGlow;
        } else {
          rainFlash = Math.max(maxBoltGlow, rainFlash - dt * 3.6);
          if (rainFlash < 0.003) rainFlash = 0;
        }

        // Decay wet rim specular heat
        const rimDecay = Math.pow(0.04, dt);
        for (let i = 0; i < RAIN_RIM_BINS; i++) {
          if (rainRimHeat[i] > 0.002) rainRimHeat[i] *= rimDecay;
          else rainRimHeat[i] = 0;
        }

        // Step Apple liquid teardrop raindrops & exact rounded card-edge collision!
        const speedMul = 1.0 + rainBoost * (0.12 + storm * 0.22);
        const maxFallY = topY + Math.min(44, (boxH || 60) * 0.45);
        for (let i = 0; i < rainPool.count; i++) {
          const vy = rainPool.vy[i] * speedMul;
          const vx = rainWind * rainPool.slant[i] * (1 + rainBoost * 0.15);
          const prevY = rainPool.y[i];
          const nx = rainPool.x[i] + vx * dt;
          const ny = prevY + vy * dt;
          rainPool.x[i] = nx;
          rainPool.y[i] = ny;

          const len = rainPool.len[i];
          const tipX = nx + (vx / Math.max(1, vy)) * len;
          const tipY = ny + len;

          // Exact Apple Weather rounded-card-top interception!
          if (tipX >= left + 1 && tipX <= right - 1 && tipY >= topY - 1) {
            const c = cardTopContour(tipX);
            if (c && tipY >= c.y && prevY + len <= c.y + vy * dt + 8) {
              const layer = rainPool.layer[i];
              const splashChance = layer === 2 ? 1.0 : layer === 1 ? (0.48 + storm * 0.42) : (0.12 + storm * 0.25);
              if (Math.random() < splashChance) {
                spawnRainSplash(tipX, c.y, c.nx, c.ny, layer, 1 + rainBoost * 0.14);
              }
              // Occasionally feed a clinging droplet onto the upper glass surface of [data-composer-card]!
              if (layer === 2 && Math.random() < (0.045 + storm * 0.045)) {
                spawnGlassDrop(tipX, true);
              }
              spawnRainDropAt(i, false);
              continue;
            }
          }
          if (ny > maxFallY || nx < left - 44 || nx > right + 54) {
            spawnRainDropAt(i, false);
          }
        }

        // Step ballistic splash micro-droplets (zero-GC swap-pop; cleanly absorbed on re-entry into card top!)
        const grav = 420 + storm * 70;
        const drag = Math.pow(0.44, dt);
        let si = 0;
        while (si < rainSplash.count) {
          rainSplash.age[si] += dt;
          rainSplash.vy[si] += grav * dt;
          rainSplash.vx[si] *= drag;
          rainSplash.x[si] += rainSplash.vx[si] * dt;
          rainSplash.y[si] += rainSplash.vy[si] * dt;
          let dead = rainSplash.age[si] >= rainSplash.life[si];
          if (!dead && rainSplash.vy[si] > 0 && rainSplash.x[si] > left + 3 && rainSplash.x[si] < right - 3 && rainSplash.y[si] > topY + 0.5) {
            const sc = cardTopContour(rainSplash.x[si]);
            if (sc && rainSplash.y[si] >= sc.y + 0.6) dead = true;
          }
          if (dead) {
            const last = --rainSplash.count;
            if (si < last) {
              rainSplash.x[si] = rainSplash.x[last];
              rainSplash.y[si] = rainSplash.y[last];
              rainSplash.vx[si] = rainSplash.vx[last];
              rainSplash.vy[si] = rainSplash.vy[last];
              rainSplash.r[si] = rainSplash.r[last];
              rainSplash.age[si] = rainSplash.age[last];
              rainSplash.life[si] = rainSplash.life[last];
              rainSplash.alpha[si] = rainSplash.alpha[last];
              rainSplash.bright[si] = rainSplash.bright[last];
            }
            continue;
          }
          si++;
        }

        // Step expanding horizontal micro-ripples & mini splash crowns (zero-GC swap-pop!)
        let ri = 0;
        while (ri < rainRipples.count) {
          rainRipples.age[ri] += dt;
          if (rainRipples.age[ri] >= rainRipples.life[ri]) {
            const last = --rainRipples.count;
            if (ri < last) {
              rainRipples.x[ri] = rainRipples.x[last];
              rainRipples.y[ri] = rainRipples.y[last];
              rainRipples.ang[ri] = rainRipples.ang[last];
              rainRipples.age[ri] = rainRipples.age[last];
              rainRipples.life[ri] = rainRipples.life[last];
              rainRipples.maxRx[ri] = rainRipples.maxRx[last];
              rainRipples.crownH[ri] = rainRipples.crownH[last];
              rainRipples.alpha[ri] = rainRipples.alpha[last];
            }
            continue;
          }
          ri++;
        }

        // Step subtle clinging rain beads along the top glass contour
        for (let i = 0; i < rainBeads.length; i++) {
          const b = rainBeads[i];
          b.age += dt;
          if (b.slideVel !== 0) b.x += b.slideVel * dt;
          if (b.age >= b.life || b.x < left + 2 || b.x > right - 2) {
            rainBeads[i] = spawnRainBead();
          }
        }

        // Step SardineFish/raindrop-fx inspired clinging, coalescing & sliding 3D water beads inside card glass!
        if (!reduced) {
          stepGlassDrops(dt);
        }
      }

      function traceTopCardContourPath(xStart, xEnd, steps = 44) {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= steps; i++) {
          const x = xStart + ((xEnd - xStart) * i) / steps;
          const c = cardTopContour(x);
          if (!c) continue;
          if (!started) { ctx.moveTo(x, c.y); started = true; }
          else ctx.lineTo(x, c.y);
        }
        return started;
      }

      function drawRain() {
        if (spanWidth <= 0) return;
        const left = boxW > 0 ? boxOffsetX : spanOffsetX;
        const width = boxW > 0 ? boxW : spanWidth;
        const right = left + width;
        const topY = boxOffsetY;
        const flash = rainFlash;
        const storm = rainStormMix;
        const isLight = lightTheme;

        ctx.save();

        // 0. Apple Weather / raindrop-fx clinging & sliding 3D optical glass droplets clipped strictly inside [data-composer-card]!
        drawGlassDrops(isLight, flash);

        // 1. Fully-feathered elliptical overhead rain-cloud veil + sheet-lightning sky glow
        //    Very restrained in drizzle mode, atmospheric in storm mode; ALWAYS fades cleanly to 0 before all canvas edges!
        const skyH = Math.max(48, topY);
        const cloudA = (0.012 + storm * 0.036) + flash * 0.085;
        if (cloudA > 0.015) {
          const cloudCenters = [0.24, 0.52, 0.78];
          for (let ci = 0; ci < cloudCenters.length; ci++) {
            const cx = left + width * cloudCenters[ci];
            const cy = skyH * 0.36;
            const rx = Math.min(width * 0.32, 185);
            const ry = skyH * 0.35;
            const distBoost = flash > 0.01 ? Math.max(0, 1 - Math.abs(cx - rainFlashX) / (width * 0.65)) : 0;
            const baseA = (0.012 + storm * 0.034) + flash * (0.07 + distBoost * 0.14);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(1, ry / Math.max(1, rx));
            const g = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
            if (isLight) {
              g.addColorStop(0, flash > 0.05 ? `rgba(128, 164, 232, ${(baseA * 1.15).toFixed(3)})` : `rgba(116, 150, 200, ${baseA.toFixed(3)})`);
              g.addColorStop(0.55, flash > 0.05 ? `rgba(140, 174, 238, ${(baseA * 0.42).toFixed(3)})` : `rgba(130, 162, 210, ${(baseA * 0.30).toFixed(3)})`);
              g.addColorStop(1, 'rgba(140, 174, 232, 0)');
            } else {
              g.addColorStop(0, flash > 0.05 ? `rgba(176, 206, 255, ${baseA.toFixed(3)})` : `rgba(108, 144, 196, ${baseA.toFixed(3)})`);
              g.addColorStop(0.55, flash > 0.05 ? `rgba(126, 166, 246, ${(baseA * 0.36).toFixed(3)})` : `rgba(96, 132, 184, ${(baseA * 0.28).toFixed(3)})`);
              g.addColorStop(1, 'rgba(106, 148, 224, 0)');
            }
            ctx.fillStyle = g;
            ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
            ctx.restore();
          }
        }

        if (flash > 0.02) {
          const fx = clampVal(rainFlashX, left + 28, right - 28);
          const fy = skyH * 0.42;
          const fRx = Math.min(Math.max(135, width * 0.38), 240);
          const fRy = skyH * 0.41;
          ctx.save();
          ctx.translate(fx, fy);
          ctx.scale(1, fRy / Math.max(1, fRx));
          const fg = ctx.createRadialGradient(0, 0, 3, 0, 0, fRx);
          fg.addColorStop(0, isLight ? `rgba(146, 176, 246, ${(flash * 0.28).toFixed(3)})` : `rgba(206, 224, 255, ${(flash * 0.32).toFixed(3)})`);
          fg.addColorStop(0.45, isLight ? `rgba(130, 166, 238, ${(flash * 0.12).toFixed(3)})` : `rgba(132, 172, 252, ${(flash * 0.14).toFixed(3)})`);
          fg.addColorStop(1, 'rgba(116, 158, 248, 0)');
          ctx.fillStyle = fg;
          ctx.fillRect(-fRx, -fRx, fRx * 2, fRx * 2);
          ctx.restore();
        }

        // 2. Exquisite multi-tier fractal lightning bolts (progressive leader zip, continuous smooth width tapering,
        //    electric lavender-blue plasma bloom + incandescent white core + ionized junction flares + rim micro-arcs!)
        if (!reduced && rainBolts.length) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let bi = 0; bi < rainBolts.length; bi++) {
            const bolt = rainBolts[bi];
            const env = lightningEnvelope(bolt);
            if (env.trunk <= 0.02) continue;

            // Upper cloud plasma burst epicenter behind bolt root (strictly feathered inside sky band)
            const burstR = Math.min(skyH * 0.34, 48);
            const bx = clampVal(bolt.x, left + burstR, right - burstR);
            const by = Math.min(skyH * 0.36, burstR + 2);
            ctx.save();
            ctx.translate(bx, by);
            ctx.scale(1.45, 0.72);
            const bg = ctx.createRadialGradient(0, 0, 1, 0, 0, burstR);
            bg.addColorStop(0, `rgba(224, 236, 255, ${(env.trunk * (isLight ? 0.32 : 0.44)).toFixed(3)})`);
            bg.addColorStop(0.45, `rgba(146, 178, 255, ${(env.trunk * 0.18).toFixed(3)})`);
            bg.addColorStop(1, 'rgba(116, 152, 248, 0)');
            ctx.fillStyle = bg;
            ctx.fillRect(-burstR, -burstR, burstR * 2, burstR * 2);
            ctx.restore();

            // 5 quantized optical width tiers so tapered branches render crisply in minimal stroke calls!
            const widthBuckets = [0.10, 0.24, 0.44, 0.72, 1.02];
            const passes = isLight
              ? [
                  { rgb: '58, 94, 212',   a: env.trunk * 0.24, wm: 9.8,  minTier: 0, maxTier: 1 },
                  { rgb: '96, 140, 240',  a: env.trunk * 0.50, wm: 4.8,  minTier: 0, maxTier: 2 },
                  { rgb: '176, 208, 255', a: env.trunk * 0.80, wm: 2.3,  minTier: 0, maxTier: 3 },
                  { rgb: '255, 255, 255', a: env.trunk * 0.99, wm: 1.15, minTier: 0, maxTier: 2 },
                ]
              : [
                  { rgb: '92, 126, 252',  a: env.trunk * 0.16, wm: 13.0, minTier: 0, maxTier: 1 },
                  { rgb: '136, 172, 255', a: env.trunk * 0.36, wm: 6.0,  minTier: 0, maxTier: 2 },
                  { rgb: '204, 224, 255', a: env.trunk * 0.72, wm: 2.5,  minTier: 0, maxTier: 3 },
                  { rgb: '255, 255, 255', a: env.trunk * (0.99 - env.cool * 0.32), wm: 1.15, minTier: 0, maxTier: 3 },
                ];

            const topFadeFrac = Math.min(0.28, 24 / Math.max(28, bolt.endY));
            for (let pi = 0; pi < passes.length; pi++) {
              const pass = passes[pi];
              if (pass.a <= 0.015) continue;
              for (let bIdx = 0; bIdx < widthBuckets.length; bIdx++) {
                const lw = Math.max(0.35, widthBuckets[bIdx] * pass.wm);
                // Tier intensity scale: capillaries dim naturally faster during dark dip & afterglow!
                const bucketTierScale = bIdx <= 1 ? (env.cap / Math.max(0.01, env.trunk)) : bIdx === 2 ? (env.branch / Math.max(0.01, env.trunk)) : 1;
                const effA = clampVal(pass.a * bucketTierScale, 0, 1);
                if (effA <= 0.015) continue;
                const gStroke = ctx.createLinearGradient(0, 0, 0, Math.max(28, bolt.endY));
                gStroke.addColorStop(0, `rgba(${pass.rgb}, 0)`);
                gStroke.addColorStop(topFadeFrac, `rgba(${pass.rgb}, ${effA.toFixed(3)})`);
                gStroke.addColorStop(1, `rgba(${pass.rgb}, ${effA.toFixed(3)})`);
                ctx.strokeStyle = gStroke;
                ctx.lineWidth = lw;
                ctx.beginPath();
                let hasSeg = false;
                for (let k = 0; k < bolt.segs.length; k++) {
                  const sg = bolt.segs[k];
                  if (sg.tier < pass.minTier || sg.tier > pass.maxTier) continue;
                  if (sg.t0 > env.reveal) continue;
                  // Map continuous segment width sg.w into quantized bucket bIdx
                  const segB = sg.w < 0.16 ? 0 : sg.w < 0.34 ? 1 : sg.w < 0.58 ? 2 : sg.w < 0.86 ? 3 : 4;
                  if (segB !== bIdx) continue;
                  const frac = sg.t1 <= env.reveal ? 1 : clampVal((env.reveal - sg.t0) / Math.max(0.001, sg.t1 - sg.t0), 0, 1);
                  ctx.moveTo(sg.x0, sg.y0);
                  ctx.lineTo(sg.x0 + (sg.x1 - sg.x0) * frac, sg.y0 + (sg.y1 - sg.y0) * frac);
                  hasSeg = true;
                }
                if (hasSeg) ctx.stroke();
              }
            }

            // Ionized plasma hot-nodes right at major fork junctions!
            if (env.trunk > 0.28) {
              for (let ji = 0; ji < bolt.junctions.length; ji++) {
                const jn = bolt.junctions[ji];
                if (jn.t > env.reveal || jn.y < 14) continue;
                const jg = ctx.createRadialGradient(jn.x, jn.y, 0.3, jn.x, jn.y, jn.r);
                jg.addColorStop(0, `rgba(255, 255, 255, ${(env.trunk * 0.72).toFixed(3)})`);
                jg.addColorStop(0.45, `rgba(176, 206, 255, ${(env.trunk * 0.34).toFixed(3)})`);
                jg.addColorStop(1, 'rgba(130, 168, 255, 0)');
                ctx.fillStyle = jg;
                ctx.fillRect(jn.x - jn.r, jn.y - jn.r, jn.r * 2, jn.r * 2);
              }
            }

            // Electric contact plasma bloom + skimming rim micro-arcs cleanly above card border!
            if (bolt.hitCard && env.reveal >= 0.96 && env.trunk > 0.22) {
              const rad = 20;
              ctx.save();
              ctx.translate(bolt.endX, bolt.endY - 1);
              ctx.scale(1.55, 0.48);
              const ig = ctx.createRadialGradient(0, 0, 1, 0, 0, rad);
              ig.addColorStop(0, `rgba(255, 255, 255, ${(env.trunk * 0.92).toFixed(3)})`);
              ig.addColorStop(0.38, `rgba(178, 210, 255, ${(env.trunk * 0.48).toFixed(3)})`);
              ig.addColorStop(1, 'rgba(120, 164, 255, 0)');
              ctx.fillStyle = ig;
              ctx.fillRect(-rad, -rad, rad * 2, rad * 2);
              ctx.restore();

              if (bolt.age < 0.26 && bolt.rimSparks.length) {
                const sa = env.trunk * (1 - bolt.age / 0.26);
                ctx.strokeStyle = `rgba(174, 210, 255, ${(sa * 0.65).toFixed(3)})`;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                for (let si = 0; si < bolt.rimSparks.length; si++) {
                  const pts = bolt.rimSparks[si];
                  ctx.moveTo(pts[0].x, pts[0].y);
                  for (let p = 1; p < pts.length; p++) ctx.lineTo(pts[p].x, pts[p].y);
                }
                ctx.stroke();
                ctx.strokeStyle = `rgba(255, 255, 255, ${(sa * 0.92).toFixed(3)})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
              }
            }
          }
        }

        // 3. Apple Weather glossy wet rim sheen along exact top superellipse contour (clean corner taper, ZERO whiskers!)
        const maxR = Math.min(width, boxH || 80) * 0.48;
        const rTL = clampVal(boxRadii[0] || 16, 0, maxR);
        const rTR = clampVal(boxRadii[1] || rTL, 0, maxR);
        const rimStart = left + Math.max(4, rTL * 0.26);
        const rimEnd = right - Math.max(4, rTR * 0.26);
        if (rimEnd - rimStart > 20 && traceTopCardContourPath(rimStart, rimEnd, 48)) {
          const rimGrad = ctx.createLinearGradient(rimStart, topY, rimEnd, topY);
          const rimAlpha = (0.14 + storm * 0.14) + flash * 0.48;
          if (isLight) {
            rimGrad.addColorStop(0, 'rgba(116, 168, 224, 0)');
            rimGrad.addColorStop(0.08, `rgba(104, 160, 222, ${(rimAlpha * 0.78).toFixed(3)})`);
            rimGrad.addColorStop(0.5, `rgba(136, 186, 238, ${(rimAlpha * 1.05).toFixed(3)})`);
            rimGrad.addColorStop(0.92, `rgba(104, 160, 222, ${(rimAlpha * 0.78).toFixed(3)})`);
            rimGrad.addColorStop(1, 'rgba(116, 168, 224, 0)');
          } else {
            rimGrad.addColorStop(0, 'rgba(148, 198, 252, 0)');
            rimGrad.addColorStop(0.08, `rgba(166, 212, 255, ${(rimAlpha * 0.72).toFixed(3)})`);
            rimGrad.addColorStop(0.5, `rgba(222, 242, 255, ${rimAlpha.toFixed(3)})`);
            rimGrad.addColorStop(0.92, `rgba(166, 212, 255, ${(rimAlpha * 0.72).toFixed(3)})`);
            rimGrad.addColorStop(1, 'rgba(148, 198, 252, 0)');
          }
          ctx.strokeStyle = rimGrad;
          ctx.lineWidth = 1.0 + storm * 0.3 + flash * 0.65;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Localized wet-rim sparkle pulses restricted cleanly to flat & gentle shoulder curve (zero corner poke-outs!)
        const heatMinX = left + Math.max(8, rTL * 0.52);
        const heatMaxX = right - Math.max(8, rTR * 0.52);
        for (let i = 0; i < RAIN_RIM_BINS; i++) {
          const heat = rainRimHeat[i];
          if (heat <= 0.06) continue;
          const rx = left + ((i + 0.5) / RAIN_RIM_BINS) * width;
          if (rx < heatMinX || rx > heatMaxX) continue;
          const c = cardTopContour(rx);
          if (!c) continue;
          const segW = Math.min(11, Math.max(5, (width / RAIN_RIM_BINS) * 0.9));
          ctx.save();
          ctx.translate(rx, c.y);
          ctx.rotate(Math.atan2(c.nx, -c.ny));
          ctx.fillStyle = isLight
            ? `rgba(104, 162, 226, ${(heat * (0.44 + flash * 0.38)).toFixed(3)})`
            : `rgba(224, 242, 255, ${(heat * (0.40 + flash * 0.42)).toFixed(3)})`;
          ctx.fillRect(-segW * 0.5, -0.6, segW, 1.2);
          ctx.restore();
        }

        // 4. Tiny clinging liquid-glass rain beads along the rounded card top edge
        const beadSprite = isLight ? beadSpriteLight : beadSpriteDark;
        for (let i = 0; i < rainBeads.length; i++) {
          const b = rainBeads[i];
          if (b.x < rimStart || b.x > rimEnd) continue;
          const c = cardTopContour(b.x);
          if (!c) continue;
          const fade = b.age < 0.45 ? b.age / 0.45 : b.age > b.life - 0.8 ? Math.max(0, (b.life - b.age) / 0.8) : 1;
          const a = b.alpha * fade * (0.85 + flash * 0.3);
          if (a <= 0.03) continue;
          const bx = b.x + c.nx * (b.r * 0.45);
          const by = c.y + c.ny * (b.r * 0.45);
          const sz = b.r * 2.5;
          ctx.globalAlpha = Math.min(1, a);
          ctx.drawImage(beadSprite, bx - sz * 0.5, by - sz * 0.5, sz, sz);
        }
        ctx.globalAlpha = 1;

        // 5. Authentic Apple Weather translucent liquid teardrop raindrops (vertical in drizzle, smoothly slanted in storm!)
        if (!reduced) {
          const sprites = isLight ? rainSpritesLight : rainSpritesDark;
          const speedMul = 1.0 + rainBoost * (0.12 + storm * 0.22);
          const maxFallY = topY + Math.min(44, (boxH || 60) * 0.45);
          const hasSlant = Math.abs(rainWind) > 1.2;
          for (let i = 0; i < rainPool.count; i++) {
            const y0 = rainPool.y[i];
            const len = rainPool.len[i];
            const by = y0 + len;
            if (by < 4) continue;
            const x0 = rainPool.x[i];
            const topFade = clampVal((by - 2) / 36, 0, 1);
            const botFade = by > topY + 6 ? clampVal(1 - (by - (topY + 6)) / Math.max(12, maxFallY - topY), 0, 1) : 1;
            const sideFade = clampVal(Math.min((x0 - (left - 24)) / 26, ((right + 24) - x0) / 26), 0, 1);
            const a = clampVal(rainPool.alpha[i] * topFade * botFade * sideFade * (1 + flash * 0.35), 0, 1);
            if (a <= 0.02) continue;
            const layer = rainPool.layer[i];
            const spr = sprites[layer];
            const dw = rainPool.wTop[i];
            ctx.globalAlpha = a;
            if (!hasSlant) {
              // Fast zero-transform vertical Apple droplet blit!
              ctx.drawImage(spr, x0 - dw * 0.5, y0, dw, len);
            } else {
              const vy = rainPool.vy[i] * speedMul;
              const vx = rainWind * rainPool.slant[i] * (1 + rainBoost * 0.15);
              const tilt = -Math.atan2(vx, Math.max(1, vy));
              ctx.save();
              ctx.translate(x0, y0);
              ctx.rotate(tilt);
              ctx.drawImage(spr, -dw * 0.5, 0, dw, len);
              ctx.restore();
            }
          }
          ctx.globalAlpha = 1;

          // 6. Subtle Apple Weather impact micro-ripples & miniature splash crowns right on the card top edge!
          for (let i = 0; i < rainRipples.count; i++) {
            const p = rainRipples.age[i] / rainRipples.life[i];
            const inv = 1 - p;
            const rx = 1.2 + rainRipples.maxRx[i] * (1 - inv * inv);
            const ry = 0.55 + (rx * 0.22);
            const a = rainRipples.alpha[i] * inv * (1 + flash * 0.35);
            ctx.save();
            ctx.translate(rainRipples.x[i], rainRipples.y[i]);
            ctx.rotate(rainRipples.ang[i]);
            ctx.strokeStyle = isLight
              ? `rgba(104, 160, 224, ${Math.min(1, a * 0.85).toFixed(3)})`
              : `rgba(182, 220, 255, ${Math.min(1, a * 0.85).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
            ctx.stroke();
            if (p < 0.42 && rainRipples.crownH[i] > 0.7) {
              const cp = p / 0.42;
              const ch = rainRipples.crownH[i] * Math.sin(cp * Math.PI);
              const cw = 1.5 + cp * 3.2;
              ctx.strokeStyle = isLight
                ? `rgba(122, 174, 232, ${Math.min(1, (1 - cp) * 0.75).toFixed(3)})`
                : `rgba(228, 244, 255, ${Math.min(1, (1 - cp) * 0.78).toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(-cw, 0);
              ctx.quadraticCurveTo(-cw * 0.45, -ch, -cw * 0.12, -ch * 0.45);
              ctx.moveTo(cw, 0);
              ctx.quadraticCurveTo(cw * 0.45, -ch, cw * 0.12, -ch * 0.45);
              ctx.stroke();
            }
            ctx.restore();
          }

          // 7. Glossy liquid-glass bouncing splash micro-droplets arcing cleanly off the rounded card edge!
          if (rainSplash.count > 0) {
            for (let i = 0; i < rainSplash.count; i++) {
              const inv = 1 - rainSplash.age[i] / rainSplash.life[i];
              const sz = rainSplash.r[i] * (0.45 + 0.55 * inv) * 3.15;
              const a = clampVal(rainSplash.alpha[i] * inv * (0.88 + flash * 0.25), 0, 1);
              if (a <= 0.03) continue;
              ctx.globalAlpha = a;
              ctx.drawImage(beadSprite, rainSplash.x[i] - sz * 0.5, rainSplash.y[i] - sz * 0.5, sz, sz);
            }
            ctx.globalAlpha = 1;
          }
        }

        ctx.restore();
      }

      function deposit(localX, amount) {
        const center = Math.floor(localX / binSize);
        if (center < 1 || center >= bins - 1) return;
        if (mode === 'winter') {
          if (capProfile.length !== bins) buildCapProfile();
          // Localized fine-grain snow mound right at the exact impact coordinate (radius ~5..7px)!
          const spread = Math.round(3 + amount * 3.0);
          const sigma2 = Math.max(3.2, spread * spread * 0.34);
          const jitter = 0.85 + Math.random() * 0.3;
          for (let d = -spread; d <= spread; d++) {
            const idx = center + d;
            if (idx < 1 || idx >= bins - 1) continue;
            const cap = capProfile[idx] || 0;
            if (cap <= 0.05) continue;
            const headroom = Math.max(0, cap - heights[idx]);
            if (headroom <= 0.01) continue;
            const weight = Math.exp(-(d * d) / sigma2);
            // Soft saturation into an undulating organic ceiling so mature snow NEVER flat-tops!
            const damp = Math.min(1, headroom / Math.max(1.2, cap * 0.45));
            heights[idx] = Math.min(cap, heights[idx] + amount * jitter * weight * damp);
          }
          relaxSteps = 3;
          notifyState();
          return;
        }
        const spread = 4;
        const denom = 9;
        for (let d = -spread; d <= spread; d++) {
          const idx = center + d;
          if (idx < 1 || idx >= bins - 1) continue;
          const t = idx / Math.max(1, bins - 1);
          const cap = maxHeight * Math.pow(Math.sin(t * Math.PI), 0.65);
          heights[idx] = Math.min(cap, heights[idx] + amount * Math.exp(-(d * d) / denom));
        }
        relaxSteps = 4;
        notifyState();
      }

      function relaxHeights() {
        if (relaxSteps <= 0) return;
        relaxSteps--;
        if (mode === 'winter') {
          // True symmetric powder angle-of-repose: ONLY slump steep overhangs (> 0.38px per 1px);
          // gentle snow mounds stay sculpted and NEVER melt into a flat pancake!
          const repose = 0.38;
          relaxDir = !relaxDir;
          if (relaxDir) {
            for (let i = 1; i < bins - 1; i++) {
              const dl = heights[i] - heights[i - 1];
              if (dl > repose) { const m = (dl - repose) * 0.30; heights[i] -= m; heights[i - 1] += m; }
              const dr = heights[i] - heights[i + 1];
              if (dr > repose) { const m = (dr - repose) * 0.30; heights[i] -= m; heights[i + 1] += m; }
            }
          } else {
            for (let i = bins - 2; i >= 1; i--) {
              const dr = heights[i] - heights[i + 1];
              if (dr > repose) { const m = (dr - repose) * 0.30; heights[i] -= m; heights[i + 1] += m; }
              const dl = heights[i] - heights[i - 1];
              if (dl > repose) { const m = (dl - repose) * 0.30; heights[i] -= m; heights[i - 1] += m; }
            }
          }
          heights[0] = 0;
          heights[bins - 1] = 0;
          return;
        }
        const factor = 0.24;
        for (let i = 1; i < bins - 1; i++) {
          const avg = (heights[i - 1] + heights[i] * 2 + heights[i + 1]) * 0.25;
          heights[i] += (avg - heights[i]) * factor;
        }
        if (bins > 2) {
          heights[0] = 0; heights[bins - 1] = 0;
          heights[1] *= 0.65; heights[bins - 2] *= 0.65;
        }
      }

      function stepPlant(dt) {
        if (!plantState || spanWidth <= 0) return;
        const ps = plantState;
        const topY = boxOffsetY;
        const anchor = getPlantAnchor();

        // Smooth exponential decay of typing speed boost (~1.6s grace tail back to gentle slow fall).
        typingBoost *= Math.pow(0.24, dt);
        if (typingBoost < 0.005) typingBoost = 0;
        if (ps.shimmerTime > 0) ps.shimmerTime = Math.max(0, ps.shimmerTime - dt);

        // 1. Graceful sustained leftward wind physics (slower billowing drift, zero wind lines, 100% leaf strip!).
        let targetBend = -0.024 * (0.5 + 0.5 * Math.sin(elapsed * 1.15)) - 0.014 * Math.sin(elapsed * 2.4) - typingBoost * 0.06;
        if (plantStorm) {
          plantStorm.elapsed += dt;
          const t = plantStorm.elapsed;
          const env = t < 0.36 ? (t / 0.36)
            : t < 2.25 ? 1.0
            : Math.max(0, 1 - (t - 2.25) / Math.max(0.25, plantStorm.duration - 2.25));
          const gust = env * (0.82 + 0.22 * Math.sin(t * 7.5) + 0.12 * Math.cos(t * 13.0));
          targetBend -= 0.28 * gust;

          // Strip canopy clusters in unhurried rolling leftward waves until 100% bare by stripTime!
          const stripFrac = clampVal(t / plantStorm.stripTime, 0, 1);
          const thresh = stripFrac >= 0.99 ? 9.9 : (stripFrac * 1.25);
          let strippedNow = 0;
          const { canopy } = ps.bp;
          for (let i = 0; i < ps.total; i++) {
            if (ps.state[i] !== 1 && canopy[i].stripOrder <= thresh) {
              if (ps.state[i] === 0) ps.attachedCount--;
              ps.state[i] = 1;
              ps.prog[i] = 0;
              strippedNow++;
              spawnPlantLeafFromCluster(i, true, 1);
            }
          }
          // Blow away base fallen petal/leaf carpet gently during the wind too!
          if (ps.carpetAlpha > 0 && !ps.bp.spec.baseCarpet.grassStrip) {
            const prevA = ps.carpetAlpha;
            ps.carpetAlpha = Math.max(0, ps.carpetAlpha - dt * 0.85);
            if (prevA > 0.05 && Math.random() < dt * 18 && plantLeaves.length < MAX_PLANT_LEAVES) {
              const bc = ps.bp.spec.baseCarpet;
              plantLeaves.push({
                x: anchor.x + (Math.random() - 0.5) * bc.halfW * 2 * PLANT_PX,
                y: topY - 1.5 - Math.random() * 4,
                vx: -(72 + Math.random() * 94),
                vy: -(16 + Math.random() * 34),
                toneIdx: Math.floor(Math.random() * ps.bp.spec.tones.length),
                sizeIdx: 1,
                swayAmp: 15, swayFreq: 2.3, phase: Math.random() * Math.PI * 2,
                rot: Math.random() * Math.PI * 2, spinVel: (Math.random() - 0.5) * 5,
                storm: true, alpha: 0.92, age: 0, maxAge: 3.4,
              });
            }
          }
          if (strippedNow > 0) notifyState();
          if (t >= plantStorm.duration) {
            plantStorm = null;
            notifyState();
          }
        }

        // 2. Integrate elastic trunk + branch group springs.
        const bendSpringK = plantStorm ? 15 : 14;
        const bendDamp = Math.pow(plantStorm ? 0.08 : 0.04, dt);
        ps.windBendVel += (targetBend - ps.windBend) * bendSpringK * dt;
        ps.windBendVel *= bendDamp;
        ps.windBend = clampVal(ps.windBend + ps.windBendVel * dt, -0.48, 0.24);

        const gDamp = Math.pow(0.05, dt);
        for (let g = 0; g < ps.groupSprings.length; g++) {
          const sp = ps.groupSprings[g];
          const gWave = -0.020 * Math.sin(elapsed * (1.6 + g * 0.31) + g * 1.4) * (1 + typingBoost * 1.4);
          sp.vel += (gWave - sp.off) * 22 * dt;
          sp.vel *= gDamp;
          sp.off = clampVal(sp.off + sp.vel * dt, -0.32, 0.32);
        }

        // Update deformed world coordinates for all skeleton segments & canopy clusters!
        computePlantKinematics(anchor.x, anchor.y);

        // 3. Advance organic regrowth (重生) staggered pop-in animation!
        let finishedRegrow = 0;
        let anyRegrowing = false;
        for (let i = 0; i < ps.total; i++) {
          if (ps.state[i] === 2) {
            anyRegrowing = true;
            if (ps.delay[i] > 0) {
              ps.delay[i] = Math.max(0, ps.delay[i] - dt);
            } else {
              ps.prog[i] = Math.min(1, ps.prog[i] + dt / 0.16);
              if (ps.prog[i] >= 1) {
                ps.state[i] = 0;
                ps.prog[i] = 1;
                ps.attachedCount++;
                finishedRegrow++;
              }
            }
          }
        }
        if (anyRegrowing || (!plantStorm && ps.attachedCount > ps.total * 0.5 && ps.carpetAlpha < 1)) {
          ps.carpetAlpha = Math.min(1, ps.carpetAlpha + dt * 2.2);
        }
        if (finishedRegrow > 0) notifyState();

        // 4. Slow ambient drifting leaves (ONLY when leaves exist on the canopy!) + faster cadence while typing!
        if (!plantStorm && ps.attachedCount > 0 && !reduced) {
          ps.ambientTimer -= dt * (1.0 + typingBoost * 3.8);
          if (ps.ambientTimer <= 0) {
            ps.ambientTimer = 0.34 + Math.random() * 0.28;
            let picked = -1;
            for (let tries = 0; tries < 10; tries++) {
              const cand = Math.floor(Math.random() * ps.total);
              if (ps.state[cand] === 0) { picked = cand; break; }
            }
            if (picked >= 0) spawnPlantLeafFromCluster(picked, false, 1);
          }
        }

        // 5. Update active drifting / storm-blown leaves (typingBoost visibly speeds up ALL falling leaves!).
        const speedMul = 1.0 + typingBoost * 2.5;
        const minLeft = spanOffsetX - PAD_X - 24;
        const maxRight = spanOffsetX + spanWidth + PAD_X + 24;
        const maxBottom = Math.max(canvasH, topY + BELOW_H);

        for (let i = plantLeaves.length - 1; i >= 0; i--) {
          const lf = plantLeaves[i];
          lf.age += dt;
          if (lf.storm) {
            // Unhurried billowing leftward breeze staying cleanly ABOVE the input card baseline!
            const lift = Math.sin(elapsed * lf.swayFreq + lf.phase) * lf.swayAmp;
            lf.vx -= 14 * dt;
            lf.vy += (5.5 + lift * 1.15) * dt;
            if (lf.y > topY - 12) lf.vy -= (lf.y - (topY - 12)) * 7.5 * dt;
            lf.vy = clampVal(lf.vy, -42, 26);
            lf.x += lf.vx * dt;
            lf.y = Math.min(topY - 1.5, lf.y + lf.vy * dt);
            lf.rot += lf.spinVel * dt;
            if (lf.age >= lf.maxAge || lf.x < minLeft || lf.x > maxRight || lf.y < -28) {
              plantLeaves[i] = plantLeaves[plantLeaves.length - 1];
              plantLeaves.pop();
            }
          } else {
            // Gentle slow float at rest -> up to 3.5x faster fall & drift while typing!
            const effMul = speedMul;
            const sway = Math.sin(elapsed * lf.swayFreq * (0.85 + typingBoost * 0.75) + lf.phase) * lf.swayAmp;
            lf.x += (lf.vx * effMul + sway * (0.65 + typingBoost * 0.55) + wind * 0.35) * dt;
            lf.y += (lf.vy * effMul + Math.cos(elapsed * lf.swayFreq + lf.phase) * 3.5) * dt;
            lf.rot += lf.spinVel * (0.8 + typingBoost * 1.1) * dt;

            // Gently settle onto the top edge of the input card as a crisp pixel petal/leaf speck!
            if (lf.y >= topY - 1.2 && lf.y <= topY + 6 && lf.x >= spanOffsetX + 4 && lf.x <= spanOffsetX + spanWidth - 4) {
              if (plantGround.length >= 52) plantGround.shift();
              plantGround.push({
                x: Math.round(lf.x),
                toneIdx: lf.toneIdx,
                w: lf.sizeIdx === 0 ? 2 : 1,
                h: 1,
              });
              plantLeaves[i] = plantLeaves[plantLeaves.length - 1];
              plantLeaves.pop();
              continue;
            }
            if (lf.age >= lf.maxAge || lf.x < minLeft || lf.x > maxRight || lf.y > maxBottom) {
              plantLeaves[i] = plantLeaves[plantLeaves.length - 1];
              plantLeaves.pop();
            }
          }
        }
      }

      function updateSweeper(dt) {
        const s = sweeper;
        if (!s || spanWidth <= 0) return;
        const prevX = s.x;
        s.x += s.speed * dt;
        if (s.kind === 'plow') s.wheelRot += (s.speed * dt) / 6.2;

        const leadOffset = s.kind === 'plow' ? 35 : 22;
        const bladeX = s.x + leadOffset;
        const prevBladeX = prevX + leadOffset;
        const rightEdge = spanOffsetX + spanWidth - 2;
        const topY = boxOffsetY;

        // Smooth continuous accumulation along swept distance (eliminates discrete stair-stepping!).
        if (bins && bladeX > spanOffsetX && prevBladeX < rightEdge + 4) {
          const sampleBin = clampVal(Math.floor((bladeX - spanOffsetX) / binSize), 0, bins - 1);
          const localH = heights[sampleBin];
          if (localH > 0.05) {
            s.targetPile = Math.min(28, s.targetPile + localH * ((bladeX - prevBladeX) / Math.max(1, binSize)) * (binSize === 1 ? 0.065 : 0.22));
          }
          // Clear bins strictly behind the curved blade so continuous clip meets cleared array seamlessly.
          const clearTo = Math.min(bins - 1, Math.floor((bladeX - spanOffsetX - 2) / binSize));
          const clearFrom = Math.max(0, Math.floor((prevBladeX - spanOffsetX - 4) / binSize));
          const sprayProb = binSize === 1 ? 0.14 : 0.35;
          for (let i = clearFrom; i <= clearTo; i++) {
            const h = heights[i];
            if (h > 0.05) {
              heights[i] = 0;
              if (Math.random() < sprayProb) {
                const up = -22 - Math.random() * 30;
                const vx = 26 + Math.random() * 42;
                spawnDrop(bladeX + 2 + Math.random() * 6, topY - Math.min(h, 10), vx, up, s.kind === 'wiper' ? 1.6 : 2.1, 0.7, Math.floor(Math.random() * 3));
              }
            }
          }
        }

        // Smoothly interpolate visual pushed snow mound.
        s.pile += (s.targetPile - s.pile) * Math.min(1, dt * 14);

        if (bladeX >= rightEdge && s.pile > 0.35) {
          const spill = Math.min(s.pile, 46 * dt + 0.9);
          s.pile = Math.max(0, s.pile - spill);
          s.targetPile = s.pile;
          const count = Math.max(1, Math.ceil(spill * 1.1));
          for (let i = 0; i < count; i++) {
            spawnDrop(rightEdge + 4 + Math.random() * 10, topY - 2 - Math.random() * Math.max(5, s.pile * 0.6), 34 + Math.random() * 54, -6 + Math.random() * 42, s.kind === 'wiper' ? 1.8 : 2.2, 0.75, Math.floor(Math.random() * 3));
          }
        }

        if (s.x > spanOffsetX + spanWidth + 74) {
          sweeper = null;
          notifyState();
        }
      }

      function step(dt) {
        elapsed += dt;
        const topY = boxOffsetY;
        if (mode === 'winter') {
          const targetFrost = 1;
          frostAlpha += (targetFrost - frostAlpha) * Math.min(1, dt * 1.4);
        }
        if (Math.random() < dt * 0.25) windTarget = (Math.random() - 0.5) * 14;
        wind += (windTarget - wind) * Math.min(1, dt * 0.7);

        if (isPlantMode(mode)) {
          stepPlant(dt);
        } else if (isGlowMode(mode)) {
          stepGlow(dt);
        } else if (mode === 'rain') {
          stepRain(dt);
        } else if (spanWidth > 0) {
          const minX = spanOffsetX, maxX = spanOffsetX + spanWidth;
          for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            const sway = Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp;
            f.x += (wind + sway) * dt;
            f.y += f.vy * dt;
            if (bins && f.x >= minX + 2 && f.x <= maxX - 2) {
              const lx = f.x - minX, bin = clampVal(Math.floor(lx / binSize), 0, bins - 1);
              if (f.y >= topY - heights[bin] && f.y <= topY + 6) {
                if (!sweeper || f.x > sweeper.x + 38) deposit(lx, f.deposit);
                flakes[i] = createFlake(false); continue;
              }
            }
            if (f.y > topY + 6 || f.x < minX - 16 || f.x > maxX + 16) flakes[i] = createFlake(false);
          }
          if (bins) relaxHeights();
        }

        if (sweeper) updateSweeper(dt);

        // Zero-GC swap-remove update of falling drops!
        const grav = isPlantMode(mode) ? 190 : 480;
        const drag = Math.pow(0.55, dt);
        const maxY = Math.max(canvasH, topY + BELOW_H);
        for (let i = dropCount - 1; i >= 0; i--) {
          dAge[i] += dt;
          if (dAge[i] >= dLife[i] || dY[i] > maxY) {
            const last = --dropCount;
            if (i !== last) {
              dX[i] = dX[last]; dY[i] = dY[last]; dVx[i] = dVx[last]; dVy[i] = dVy[last];
              dR[i] = dR[last]; dAge[i] = dAge[last]; dLife[i] = dLife[last]; dVar[i] = dVar[last];
            }
            continue;
          }
          dVy[i] += grav * dt;
          dVx[i] *= drag;
          dX[i] += dVx[i] * dt;
          dY[i] += dVy[i] * dt;
        }
      }

      function drawSurfaceBank() {
        if (!bins || !hasAccCached || isPlantMode(mode)) return;
        const left = spanOffsetX, top = boxOffsetY, width = spanWidth;
        const clipLeft = sweeper ? (sweeper.x + (sweeper.kind === 'plow' ? 35 : 22)) : 0;

        ctx.save();
        if (clipLeft > left) {
          ctx.beginPath();
          ctx.rect(clipLeft, 0, canvasW - clipLeft, top + 6);
          ctx.clip();
        }

        if (mode === 'winter') {
          // 1px-resolution snow contours ONLY across actual accumulated snow patches (bare spots stay 100% bare!).
          const smoothH = i => (i <= 0 || i >= bins - 1)
            ? heights[i]
            : (heights[i - 1] * 0.2 + heights[i] * 0.6 + heights[i + 1] * 0.2);

          ctx.fillStyle = grads.snow || (lightTheme ? '#cbe1f7' : '#edf5fc');
          ctx.beginPath();
          let inRun = false;
          for (let i = 0; i < bins; i++) {
            const h = smoothH(i);
            const x = left + i * binSize;
            if (h > 0.06) {
              if (!inRun) {
                ctx.moveTo(x - 0.5, top + 0.3);
                inRun = true;
              }
              ctx.lineTo(x, top - h);
            } else if (inRun) {
              ctx.lineTo(x + 0.5, top + 0.3);
              ctx.closePath();
              inRun = false;
            }
          }
          if (inRun) {
            ctx.lineTo(left + width, top + 0.3);
            ctx.closePath();
          }
          ctx.fill();

          // Silky snow-crust contour highlight ONLY along actual snow mounds.
          ctx.strokeStyle = lightTheme ? 'rgba(148, 190, 234, 0.90)' : 'rgba(255, 255, 255, 0.86)';
          ctx.lineWidth = lightTheme ? 1.0 : 0.95;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          ctx.beginPath();
          let inCrust = false;
          for (let i = 1; i < bins - 1; i++) {
            const h = smoothH(i);
            const x = left + i * binSize;
            if (h > 0.35) {
              if (!inCrust) {
                ctx.moveTo(x, top - h + 0.35);
                inCrust = true;
              } else {
                ctx.lineTo(x, top - h + 0.35);
              }
            } else if (inCrust) {
              inCrust = false;
            }
          }
          ctx.stroke();
          ctx.restore();
          return;
        }

        ctx.beginPath();
        ctx.moveTo(left, top + 0.5);
        for (let i = 0; i < bins; i++) {
          const x = left + i * binSize, y = top - heights[i];
          if (i === 0) ctx.lineTo(x, y);
          else {
            const px = left + (i - 1) * binSize, py = top - heights[i - 1];
            ctx.quadraticCurveTo(px, py, (px + x) * 0.5, (py + y) * 0.5);
          }
        }
        ctx.lineTo(left + width, top + 0.5);
        ctx.closePath();

        ctx.fillStyle = grads.rain || '#8ecaff';
        ctx.fill();
        ctx.restore();
      }

      /* Crisp pixel-stepped articulated woody skeleton renderer:
         - True 8-connected Bresenham 1px stepping for fine twigs (zero clunky double-pixel blobs!)
         - Sculpted multi-tone bark shading + organic curved root flare for thick trunks & boughs! */
      function drawPlantSkeleton(anchorX, anchorY) {
        const ps = plantState;
        const { segs, spec } = ps.bp;
        const [bDark, bMid, bHi] = spec.bark;
        const baseX = Math.round(anchorX);
        const baseY = Math.round(anchorY);
        const lightSign = spec.lightX >= 0 ? 1 : -1;

        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          const x0 = ps.segStartX[i], y0 = ps.segStartY[i];
          const x1 = ps.segEndX[i], y1 = ps.segEndY[i];

          // Razor-fine 1px Bresenham stepping for hair-thin outer twigs & forked spurs!
          if (seg.w0 <= 1.25 && seg.w1 <= 1.25) {
            let ix = Math.round(x0), iy = Math.round(y0);
            const ex = Math.round(x1), ey = Math.round(y1);
            const adx = Math.abs(ex - ix), ady = Math.abs(ey - iy);
            const sx = ix < ex ? 1 : -1, sy = iy < ey ? 1 : -1;
            let err = adx - ady;
            ctx.fillStyle = seg.depth >= 3 ? bMid : bDark;
            for (let guard = 0; guard < 220; guard++) {
              if (iy <= 0) ctx.fillRect(baseX + ix * PLANT_PX, baseY + iy * PLANT_PX, PLANT_PX, PLANT_PX);
              if (ix === ex && iy === ey) break;
              const e2 = err * 2;
              if (e2 > -ady) { err -= ady; ix += sx; }
              if (e2 < adx) { err += adx; iy += sy; }
            }
            continue;
          }

          const dx = x1 - x0, dy = y1 - y0;
          const dist = Math.hypot(dx, dy) || 1;
          const nx = -dy / dist, ny = dx / dist;
          const steps = Math.max(3, Math.ceil(dist * 1.65));

          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const cx = x0 + dx * t;
            const cy = y0 + dy * t;
            // Smooth exponential root buttress flare planted flat against the ground line (sakura & maple)
            const rootFlare = (seg.parent < 0 && ps.kind !== 'meadow' && t < 0.42)
              ? Math.pow(1 - t / 0.42, 1.55) * (ps.kind === 'maple' ? 4.2 : 2.6) : 0;
            const w = seg.w0 + (seg.w1 - seg.w0) * t + rootFlare;
            const pxW = Math.max(1, Math.round(w));
            // Smoothly blend normal from flat-ground horizontal to perpendicular so trunk edge has zero notch!
            let rNx = nx, rNy = ny;
            if (seg.parent < 0 && t < 0.45) {
              const b = clampVal(t / 0.45, 0, 1);
              const bx = 1 * (1 - b) + nx * b;
              const by = ny * b;
              const bLen = Math.hypot(bx, by) || 1;
              rNx = bx / bLen; rNy = by / bLen;
            }

            if (pxW <= 1) {
              const gx = Math.round(cx), gy = Math.min(0, Math.round(cy));
              ctx.fillStyle = bMid;
              ctx.fillRect(baseX + gx * PLANT_PX, baseY + gy * PLANT_PX, PLANT_PX, PLANT_PX);
            } else {
              const half = (pxW - 1) * 0.5;
              for (let k = 0; k < pxW; k++) {
                const off = k - half;
                const gx = Math.round(cx + rNx * off);
                const gy = Math.min(0, Math.round(cy + rNy * off));
                const isLitEdge = pxW >= 4 && (lightSign < 0 ? k === 0 : k === pxW - 1) && ((s + i) % 3 !== 0);
                const isShadowEdge = (lightSign < 0 ? k >= pxW - (pxW >= 6 ? 2 : 1) : k < (pxW >= 6 ? 2 : 1));
                ctx.fillStyle = isLitEdge ? bHi : isShadowEdge ? bDark : bMid;
                ctx.fillRect(baseX + gx * PLANT_PX, baseY + gy * PLANT_PX, PLANT_PX, PLANT_PX);
              }
            }
          }
        }
      }

      function drawPlant() {
        if (!plantState || spanWidth <= 0) return;
        const ps = plantState;
        const { bp, state, prog, worldX, worldY } = ps;
        const { canopy, clusterSprites, leafSprites, carpetPixels, spec } = bp;
        const anchor = getPlantAnchor();
        const baseX = Math.round(anchor.x);
        const baseY = Math.round(anchor.y);

        // Keep kinematics fresh in case resize happened right before first draw.
        if (ps.segEndY.length && ps.segEndY[0] === 0 && ps.segStartY[0] === 0) {
          computePlantKinematics(anchor.x, anchor.y);
        }

        ctx.save();
        ctx.imageSmoothingEnabled = false;

        // 1. Back ground carpet / grass strip around root base + settled fallen petals/leaves along input border.
        for (let i = 0; i < carpetPixels.length; i++) {
          const cp = carpetPixels[i];
          if (cp.front || (!cp.static && ps.carpetAlpha <= 0.02)) continue;
          ctx.globalAlpha = cp.static ? 1 : ps.carpetAlpha;
          ctx.fillStyle = cp.col;
          ctx.fillRect(baseX + cp.x * PLANT_PX, baseY + (cp.y - 1) * PLANT_PX, (cp.w || 1) * PLANT_PX, PLANT_PX);
        }
        ctx.globalAlpha = 1;
        for (let i = 0; i < plantGround.length; i++) {
          const gp = plantGround[i];
          ctx.fillStyle = spec.tones[gp.toneIdx % spec.tones.length];
          ctx.fillRect(gp.x, baseY - PLANT_PX, gp.w * PLANT_PX, PLANT_PX);
        }

        const drawCanopyPass = isBehind => {
          for (let i = 0; i < canopy.length; i++) {
            const c = canopy[i];
            if (c.behind !== isBehind) continue;
            const st = state[i];
            if (st === 1) continue; // blown off!
            let scale = 1;
            if (st === 2) {
              const p = prog[i];
              if (p <= 0.01) continue;
              // Crisp elastic overshoot pop-in (FeralUI Grow back feel!)
              const inv = 1 - p;
              scale = clampVal(1 - inv * inv * (1.15 - 1.55 * p), 0.25, 1.15);
            } else if (ps.shimmerTime > 0) {
              const wave = Math.sin((0.42 - ps.shimmerTime) * 18 - c.regrowOrder * 4.5);
              scale = 1 + Math.max(0, wave) * 0.12;
            }
            const sprite = clusterSprites[c.toneIdx][c.variant];
            const dw = sprite.width * PLANT_PX * scale;
            const dh = sprite.height * PLANT_PX * scale;
            const dx = Math.round(worldX[i] - dw * 0.5);
            const dy = Math.round(worldY[i] - dh * 0.5);
            ctx.drawImage(sprite, dx, dy, dw, dh);
          }
        };

        // 2. Back shadow canopy layer (behind woody skeleton)
        drawCanopyPass(true);

        // 3. Articulated crisp pixel-art woody skeleton (always visible through gaps & when stripped bare!)
        drawPlantSkeleton(anchor.x, anchor.y);

        // 3b. Front root-hugging fallen leaf/petal flecks so trunk base nestles organically into the ground bed!
        for (let i = 0; i < carpetPixels.length; i++) {
          const cp = carpetPixels[i];
          if (!cp.front || (!cp.static && ps.carpetAlpha <= 0.02)) continue;
          ctx.globalAlpha = cp.static ? 1 : ps.carpetAlpha;
          ctx.fillStyle = cp.col;
          ctx.fillRect(baseX + cp.x * PLANT_PX, baseY + (cp.y - 1) * PLANT_PX, (cp.w || 1) * PLANT_PX, PLANT_PX);
        }
        ctx.globalAlpha = 1;

        // 4. Midtone & sunlit foreground canopy clusters
        drawCanopyPass(false);

        // 5. Active drifting & storm-blown pixel leaves/petals (zero wind lines!)
        if (!reduced) {
          for (let i = 0; i < plantLeaves.length; i++) {
            const lf = plantLeaves[i];
            const fade = lf.age < 0.08 ? lf.age / 0.08 : lf.age > lf.maxAge - 0.35 ? Math.max(0, (lf.maxAge - lf.age) / 0.35) : 1;
            const alpha = lf.alpha * fade;
            if (alpha <= 0.02) continue;
            const sprite = leafSprites[lf.toneIdx % leafSprites.length][lf.sizeIdx];
            const w = sprite.width * PLANT_PX;
            const h = sprite.height * PLANT_PX;
            // Flutter squash/flip without blurry subpixel distortion
            const flipX = Math.cos(lf.rot) < 0 ? -1 : 1;
            const tilt = Math.round((Math.sin(lf.rot) * 0.45) * 4) / 4;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(Math.round(lf.x), Math.round(lf.y));
            ctx.rotate(tilt);
            ctx.scale(flipX, 1);
            ctx.drawImage(sprite, -w * 0.5, -h * 0.5, w, h);
            ctx.restore();
          }
          // Send-drop particles if any
          for (let i = 0; i < dropCount; i++) {
            ctx.globalAlpha = (1 - dAge[i] / dLife[i]) * 0.92;
            const sprite = leafSprites[dVar[i] % leafSprites.length][1];
            const w = sprite.width * PLANT_PX, h = sprite.height * PLANT_PX;
            ctx.drawImage(sprite, Math.round(dX[i] - w * 0.5), Math.round(dY[i] - h * 0.5), w, h);
          }
          ctx.globalAlpha = 1;
        }

        ctx.restore();
      }

      function drawSweeper() {
        const s = sweeper;
        if (!s) return;
        const y = boxOffsetY, rightEnd = spanOffsetX + spanWidth;
        const fadeIn = clampVal((s.x - (spanOffsetX - 52)) / 28, 0, 1);
        const fadeOut = s.x > rightEnd - 6 ? clampVal(1 - (s.x - (rightEnd - 6)) / 64, 0, 1) : 1;

        ctx.save();
        ctx.globalAlpha = fadeIn * fadeOut;
        if (s.kind === 'plow') {
          ctx.translate(s.x, y);
          if (s.pile > 0.5) {
            const mh = clampVal(6 + s.pile * 0.78, 6, 26);
            const mw = clampVal(12 + s.pile * 1.05, 12, 34);
            ctx.beginPath();
            ctx.moveTo(31, 1);
            ctx.quadraticCurveTo(34 + mw * 0.35, -mh * 1.18, 32 + mw, 1);
            ctx.closePath();
            ctx.fillStyle = grads.plowSnow || (lightTheme ? '#c4def6' : '#edf6ff');
            ctx.fill();
            if (lightTheme) {
              ctx.strokeStyle = 'rgba(148, 190, 234, 0.85)';
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
          if (bitmaps.plow) ctx.drawImage(bitmaps.plow, -39, -39, 78, 44);
          const pulse = 0.45 + 0.55 * Math.sin(elapsed * 14);
          ctx.fillStyle = `rgba(255, 152, 38, ${pulse.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(4.5, -35.5, 2.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `rgba(255, 196, 92, ${(pulse * 0.3).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(4.5, -35.5, 6.0, 0, Math.PI * 2); ctx.fill();
          const cos = Math.cos(s.wheelRot) * 2.2, sin = Math.sin(s.wheelRot) * 2.2;
          for (let k = 0; k < 2; k++) {
            const wx = k === 0 ? -20 : 8, wy = -4.8;
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(wx, wy, 5.6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(wx, wy, 2.5, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.1; ctx.beginPath();
            ctx.moveTo(wx - cos, wy - sin); ctx.lineTo(wx + cos, wy + sin);
            ctx.moveTo(wx + sin, wy - cos); ctx.lineTo(wx - sin, wy + cos);
            ctx.stroke();
          }
        } else if (s.kind === 'wiper') {
          ctx.translate(s.x, y);
          if (s.pile > 0.3) {
            const mw = clampVal(8 + s.pile * 0.9, 8, 22), mh = clampVal(3 + s.pile * 0.32, 3, 10);
            ctx.beginPath(); ctx.moveTo(20, 1); ctx.quadraticCurveTo(22 + mw * 0.4, -mh, 22 + mw, 1); ctx.closePath();
            ctx.fillStyle = 'rgba(165, 222, 255, 0.85)'; ctx.fill();
          }
          if (bitmaps.wiper) ctx.drawImage(bitmaps.wiper, -24, -27, 48, 28.5);
        }
        ctx.restore();
      }

      function draw() {
        if (!ctx || !canvasW || !canvasH) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, canvasW, canvasH);
        if (!mode || suspended) return;

        if (isPlantMode(mode)) {
          drawPlant();
          return;
        }
        if (isGlowMode(mode)) {
          drawGlow();
          return;
        }
        if (mode === 'rain') {
          drawRain();
          return;
        }

        if (mode === 'winter' && frostBitmap && frostAlpha > 0.02 && boxW > 0 && boxH > 0) {
          ctx.globalAlpha = frostAlpha;
          ctx.drawImage(frostBitmap, boxOffsetX, boxOffsetY, boxW, boxH);
          ctx.globalAlpha = 1;
        }
        drawSurfaceBank();
        drawSweeper();

        if (!reduced) {
          ctx.fillStyle = lightTheme ? '#88b4e3' : '#eef6ff';
          for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            const alpha = f.alpha * (f.y < 28 ? f.y / 28 : 1);
            if (alpha <= 0.02) continue;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
          const dropSprite = lightTheme ? flakeSpriteLight : flakeSprite;
          for (let i = 0; i < dropCount; i++) {
            ctx.globalAlpha = (1 - dAge[i] / dLife[i]) * 0.92;
            const s = dR[i] * 2.2;
            ctx.drawImage(dropSprite, dX[i] - s * 0.5, dY[i] - s * 0.5, s, s);
          }
          ctx.globalAlpha = 1;
        }
      }

      const scope = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : globalThis);
      const scheduleFrame = typeof scope.requestAnimationFrame === 'function'
        ? (fn => scope.requestAnimationFrame(fn))
        : (fn => scope.setTimeout(() => fn(performance.now()), 16));
      const cancelFrame = typeof scope.cancelAnimationFrame === 'function'
        ? (id => scope.cancelAnimationFrame(id))
        : (id => scope.clearTimeout(id));

      function tick(now) {
        raf = 0;
        if (suspended || !mode || spanWidth <= 0) return;
        const highFps = isPlantMode(mode) || isGlowMode(mode) || mode === 'rain' || !!sweeper || dropCount > 0;
        if (!highFps && lastDrawAt && now - lastDrawAt < 32) {
          raf = scheduleFrame(tick);
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        lastDrawAt = now;
        step(dt);
        draw();
        raf = scheduleFrame(tick);
      }

      function startLoop() {
        if (raf || suspended || !mode || spanWidth <= 0) return;
        lastTime = performance.now();
        lastDrawAt = 0;
        if (reduced) { draw(); return; }
        raf = scheduleFrame(tick);
      }

      function stopLoop() {
        if (raf) cancelFrame(raf);
        raf = 0;
      }

      return {
        handle(msg) {
          switch (msg.type) {
            case 'init':
              reduced = !!msg.reduced;
              if (msg.light !== undefined) lightTheme = !!msg.light;
              if (msg.rainIntensity === 'storm' || msg.rainIntensity === 'drizzle') {
                rainIntensity = msg.rainIntensity;
                rainStormMix = rainIntensity === 'storm' ? 1 : 0;
              }
              break;
            case 'rainIntensity': {
              const nextI = msg.value === 'storm' ? 'storm' : 'drizzle';
              if (nextI !== rainIntensity) {
                rainIntensity = nextI;
                if (rainIntensity === 'storm') {
                  // Prompt first storm thunderbolt (~1.4..2.4s) so switching to heavy rain feels immediately alive!
                  nextLightningIn = Math.min(nextLightningIn, 1.4 + Math.random() * 1.0);
                } else {
                  nextLightningIn = 999;
                }
                if (mode === 'rain' && !suspended) startLoop();
              }
              break;
            }
            case 'theme': {
              const nextLight = !!msg.light;
              if (nextLight !== lightTheme) {
                lightTheme = nextLight;
                if (canvasW > 0 && canvasH > 0) buildGradients();
                if (boxW > 0 && boxH > 0) buildFrostBitmap();
                if (!suspended && mode && spanWidth > 0) draw();
              }
              break;
            }
            case 'bitmap':
              bitmaps[msg.name] = msg.bitmap;
              break;
            case 'mode': {
              const changed = msg.mode !== mode;
              mode = msg.mode;
              binSize = mode === 'winter' ? 1 : 4;
              maxHeight = mode === 'rain' ? 5.5 : 8.5;
              if (!mode) {
                stopLoop();
                flakes = []; dropCount = 0; sweeper = null;
                plantState = null; plantStorm = null; plantLeaves = []; plantGround = []; typingBoost = 0;
                resetRain();
                resetGlow();
                heights = new Float32Array(0); bins = 0;
                if (ctx && canvasW && canvasH) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, canvasW, canvasH); }
                notifyState();
              } else if (changed) {
                flakes = []; dropCount = 0; sweeper = null;
                plantState = null; plantStorm = null; plantLeaves = []; plantGround = []; typingBoost = 0;
                resetRain();
                resetGlow();
                if (spanWidth > 0) {
                  if (isPlantMode(mode)) {
                    bins = 0; heights = new Float32Array(0);
                    initPlant(mode);
                  } else if (isGlowMode(mode)) {
                    bins = 0; heights = new Float32Array(0);
                    initGlow();
                  } else if (mode === 'rain') {
                    bins = 0; heights = new Float32Array(0);
                    initRain();
                  } else {
                    bins = Math.max(16, Math.ceil(spanWidth / binSize));
                    heights = new Float32Array(bins);
                    if (mode === 'winter') buildCapProfile();
                    seedDusting();
                    seedFlakes();
                  }
                  buildGradients();
                  notifyState();
                  if (!suspended) startLoop();
                }
              }
              break;
            }
            case 'resize': {
              const prevBoxOffsetY = boxOffsetY;
              const prevBoxW = boxW, prevBoxH = boxH, prevRKey = boxRadii.join(',');
              const prevBoxBorder = boxBorder, prevCornerK = cornerK;
              spanWidth = msg.spanWidth;
              if (msg.spanOffsetX !== undefined) spanOffsetX = msg.spanOffsetX;
              if (msg.boxW) {
                boxOffsetX = msg.boxOffsetX !== undefined ? msg.boxOffsetX : PAD_X;
                boxOffsetY = msg.boxOffsetY !== undefined ? msg.boxOffsetY : BAND_H;
                boxW = msg.boxW;
                boxH = msg.boxH;
                if (Array.isArray(msg.boxRadii)) boxRadii = msg.boxRadii;
                if (msg.boxBorder !== undefined) boxBorder = msg.boxBorder;
                if (msg.cornerK !== undefined) cornerK = msg.cornerK;
              }
              canvasW = msg.width;
              canvasH = msg.height;
              dpr = msg.dpr;
              const pw = Math.max(1, Math.round(canvasW * dpr));
              const ph = Math.max(1, Math.round(canvasH * dpr));
              if (canvas.width !== pw || canvas.height !== ph || Math.abs(prevBoxOffsetY - boxOffsetY) > 0.1) {
                if (canvas.width !== pw || canvas.height !== ph) {
                  canvas.width = pw;
                  canvas.height = ph;
                }
                buildGradients();
              }
              if (boxW > 0 && (!frostBitmap || Math.abs(prevBoxW - boxW) > 0.5 || Math.abs(prevBoxH - boxH) > 0.5 || prevRKey !== boxRadii.join(',') || Math.abs(prevBoxBorder - boxBorder) > 0.1 || Math.abs(prevCornerK - cornerK) > 0.05)) {
                buildFrostBitmap();
                buildGlowPerimeter();
              }
              if (isPlantMode(mode)) {
                if (!plantState || plantState.kind !== mode || msg.reseed) {
                  initPlant(mode);
                } else {
                  const anchor = getPlantAnchor();
                  computePlantKinematics(anchor.x, anchor.y);
                }
              } else if (isGlowMode(mode)) {
                if (!glowPerim || msg.reseed) initGlow();
                else ensureGlowSurfaces();
              } else if (mode === 'rain') {
                if (!rainPool.count || msg.reseed || Math.abs(prevBoxW - boxW) > 12) {
                  initRain();
                } else if (!glassDrops.length && boxW >= 40) {
                  seedGlassDrops();
                }
              } else {
                const nextBins = Math.max(16, Math.ceil(spanWidth / binSize));
                if (!heights.length || msg.reseed) {
                  bins = nextBins;
                  heights = new Float32Array(nextBins);
                  if (mode === 'winter') buildCapProfile();
                  if (mode) seedDusting();
                } else if (nextBins !== bins) {
                  const resampled = new Float32Array(nextBins);
                  for (let i = 0; i < nextBins; i++) resampled[i] = heights[Math.min(bins - 1, Math.floor((i / nextBins) * bins))];
                  bins = nextBins; heights = resampled;
                  if (mode === 'winter') buildCapProfile();
                }
                if (mode && (!flakes.length || msg.reseed)) seedFlakes();
              }
              notifyState();
              if (!suspended && mode) startLoop();
              break;
            }
            case 'suspend':
              suspended = !!msg.value;
              if (suspended) {
                stopLoop();
                if (msg.clearVisual && ctx && canvasW && canvasH) {
                  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                  ctx.clearRect(0, 0, canvasW, canvasH);
                }
              } else if (mode && spanWidth > 0) {
                startLoop();
              }
              break;
            case 'pointer': {
              if (!isGlowMode(mode)) break;
              glowState.ptrActive = !!msg.active;
              if (glowState.ptrActive) {
                glowState.ptrX = Number(msg.x) || 0;
                glowState.ptrY = Number(msg.y) || 0;
              }
              updateGlowPointerTarget();
              if (!suspended && spanWidth > 0) startLoop();
              break;
            }
            case 'hit': {
              if (!mode || suspended || reduced || spanWidth <= 0) break;
              const lx = clampVal(msg.x, 0.05, 0.95) * spanWidth;
              const cx = spanOffsetX + lx;
              const topY = boxOffsetY;
              if (isGlowMode(mode)) {
                glowState.energy = Math.min(1, glowState.energy + 0.24);
                glowState.hitNormX = clampVal(msg.x, 0.04, 0.96);
                glowState.hitRipple = Math.min(1, glowState.hitRipple + 0.62);
                if (mode === 'glowPointer' && !glowState.ptrActive && glowPerim) {
                  // Gently wake spotlight along the top contour above the user's typing caret
                  glowState.hitWake = Math.min(1, glowState.hitWake + 0.55);
                  const tx = glowPerim.x0 + glowPerim.iw * glowState.hitNormX;
                  const ty = glowPerim.y0;
                  let best = 0, bestD2 = Infinity;
                  for (let i = 0; i < GLOW_N; i++) {
                    const dx = glowPerim.px[i] - tx, dy = glowPerim.py[i] - ty;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < bestD2) { bestD2 = d2; best = i; }
                  }
                  glowState.ptrTargetS = best / GLOW_N;
                }
                break;
              }
              if (isPlantMode(mode) && plantState) {
                // Typing visibly speeds up ALL falling leaves + gives the right-side plant a lively rustle & extra leaf shed!
                typingBoost = Math.min(1.0, typingBoost + 0.28);
                plantState.windBendVel -= 0.22;
                const g = Math.floor(Math.random() * plantState.groupSprings.length);
                plantState.groupSprings[g].vel += (Math.random() > 0.3 ? -1 : 0.6) * 0.55;
                if (plantState.attachedCount > 0 && !plantStorm) {
                  const burst = typingBoost > 0.65 ? 2 : 1;
                  for (let b = 0; b < burst; b++) {
                    for (let tries = 0; tries < 8; tries++) {
                      const cand = Math.floor(Math.random() * plantState.total);
                      if (plantState.state[cand] === 0) {
                        spawnPlantLeafFromCluster(cand, false, 1.05 + typingBoost * 0.25);
                        break;
                      }
                    }
                  }
                }
              } else if (mode === 'rain') {
                rainBoost = Math.min(1, rainBoost + (rainStormMix > 0.35 ? 0.22 : 0.08));
                const c = cardTopContour(cx);
                if (c) spawnRainSplash(cx + (Math.random() - 0.5) * 10, c.y, c.nx, c.ny, rainStormMix > 0.35 ? 2 : 1, rainStormMix > 0.35 ? 1.05 : 0.78);
                if (Math.random() < 0.14) spawnGlassDrop(cx + (Math.random() - 0.5) * 28, true);
              } else if (bins) {
                const bin = clampVal(Math.floor(lx / binSize), 0, bins - 1);
                const h = heights[bin] || 0;
                if (h > 1.2) { heights[bin] = Math.max(0, h - 0.18); relaxSteps = 2; spawnDrop(cx + (Math.random() - 0.5) * 6, topY - h, (Math.random() - 0.5) * 20, -16 - Math.random() * 14, 1.5, 0.5, 0); }
              }
              break;
            }
            case 'windAction':
              if (isPlantMode(mode) && !suspended && spanWidth > 0) {
                if (!plantState) initPlant(mode);
                if (reduced) {
                  for (let i = 0; i < plantState.total; i++) { plantState.state[i] = 1; plantState.prog[i] = 0; }
                  plantState.attachedCount = 0;
                  plantState.carpetAlpha = 0;
                  plantGround = [];
                  draw();
                  notifyState();
                } else {
                  triggerPlantWind();
                }
              }
              break;
            case 'regrowAction':
              if (isPlantMode(mode) && !suspended && spanWidth > 0) {
                if (!plantState) initPlant(mode);
                if (reduced) {
                  for (let i = 0; i < plantState.total; i++) { plantState.state[i] = 0; plantState.prog[i] = 1; }
                  plantState.attachedCount = plantState.total;
                  plantState.carpetAlpha = 1;
                  draw();
                  notifyState();
                } else {
                  triggerPlantRegrow();
                }
              }
              break;
            case 'clearAction': {
              if (!mode || suspended || spanWidth <= 0) break;
              if (isGlowMode(mode)) {
                glowState.sendPulse = 1;
                startLoop();
                break;
              }
              if (isPlantMode(mode)) {
                if (!plantState) initPlant(mode);
                if (plantState.attachedCount === 0) triggerPlantRegrow();
                else triggerPlantWind();
                break;
              }
              if (mode === 'rain') {
                triggerLightning(true);
                break;
              }
              if (!sweeper) {
                if (reduced) { heights.fill(0); draw(); notifyState(); break; }
                if (mode === 'winter') sweeper = { kind: 'plow', x: spanOffsetX - 52, speed: clampVal(spanWidth * 0.16, 88, 128), pile: 0, targetPile: 0, wheelRot: 0 };
                notifyState();
              }
              startLoop();
              break;
            }
            case 'send': {
              if (!mode || suspended || spanWidth <= 0) break;
              const topY = boxOffsetY;
              if (isGlowMode(mode)) {
                glowState.sendPulse = 1;
                glowState.energy = Math.min(1, glowState.energy + 0.5);
                startLoop();
                break;
              }
              if (mode === 'rain') {
                if (!reduced) {
                  const stormNow = rainStormMix > 0.35;
                  rainBoost = Math.min(1, rainBoost + (stormNow ? 0.55 : 0.18));
                  const left = boxW > 0 ? boxOffsetX : spanOffsetX;
                  const width = boxW > 0 ? boxW : spanWidth;
                  const splashCount = stormNow ? 10 : 4;
                  for (let k = 0; k < splashCount; k++) {
                    const sx = left + 12 + Math.random() * Math.max(10, width - 24);
                    const c = cardTopContour(sx);
                    if (c) spawnRainSplash(sx, c.y, c.nx, c.ny, stormNow ? 2 : 1, stormNow ? 1.15 : 0.85);
                  }
                  if (stormNow && Math.random() < 0.35) triggerLightning(false);
                }
                startLoop();
                break;
              }
              if (isPlantMode(mode) && plantState) {
                // Celebratory breezy flutter + drop settled ground petals without stripping the canopy bare!
                plantState.windBendVel -= 0.75;
                for (let g = 0; g < plantState.groupSprings.length; g++) {
                  plantState.groupSprings[g].vel -= 0.5 + Math.random() * 0.5;
                }
                if (plantState.attachedCount > 0 && !reduced) {
                  for (let k = 0; k < 10; k++) {
                    for (let tries = 0; tries < 8; tries++) {
                      const cand = Math.floor(Math.random() * plantState.total);
                      if (plantState.state[cand] === 0) {
                        spawnPlantLeafFromCluster(cand, false, 1.55);
                        break;
                      }
                    }
                  }
                }
                for (let i = 0; i < plantGround.length; i++) {
                  const gp = plantGround[i];
                  spawnDrop(gp.x, topY - 1, -18 - Math.random() * 28, 18 + Math.random() * 44, 2, 0.75, gp.toneIdx);
                }
                plantGround = [];
                startLoop();
                break;
              }
              if (!bins) break;
              if (reduced) { heights.fill(0); draw(); notifyState(); break; }
              const minSpacing = Math.max(8, spanWidth / 48);
              let lastDropX = -999;
              for (let i = 0; i < bins; i++) {
                const h = heights[i];
                const px = i * binSize;
                if (h > 0.35 && (px - lastDropX) >= minSpacing) {
                  lastDropX = px;
                  const cx = spanOffsetX + px;
                  const chunks = h > 5.5 ? 2 : 1;
                  for (let c = 0; c < chunks; c++) {
                    const cy = topY - (h * (c + 0.45)) / chunks;
                    const r = mode === 'rain' ? 1.8 + Math.random() * 1.2 : clampVal(1.8 + h * 0.16 + Math.random() * 1.1, 1.8, 4.0);
                    const vx = (Math.random() - 0.5) * 18;
                    spawnDrop(cx + (Math.random() - 0.5) * 4, cy, vx, 22 + Math.random() * 52, r, 0.65 + Math.random() * 0.4, Math.floor(Math.random() * 3));
                  }
                }
                heights[i] = 0;
              }
              notifyState();
              startLoop();
              break;
            }
            case 'step': // Direct test hook for non-Worker verification
              step(msg.dt || 0.016);
              draw();
              break;
            case 'destroy':
              stopLoop();
              break;
          }
        },
      };
    }

