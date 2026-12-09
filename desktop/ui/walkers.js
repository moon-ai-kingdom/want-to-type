function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

/* ---------------- Whale Girl (大肥鱼) ---------------- */
const WHALE_GIRL_ART = {
  run: './assets/whale-girl-run.webp',
  idle: './assets/whale-girl-idle.webp',
};

class WhaleGirlSprite {
  constructor(parent, reduced) {
    this.reduced = reduced;
    this.node = document.createElement('span');
    this.node.className = 'wtt-girl-sprite';
    this.node.setAttribute('aria-hidden', 'true');
    parent.appendChild(this.node);
    this.animation = null;
    this.action = null;
  }

  show(action) {
    if (this.action === action) return;
    this.stop();
    this.action = action;
    const frames = action === 'idle' ? 1 : 24;
    this.node.style.backgroundImage = 'url("' + WHALE_GIRL_ART[action] + '")';
    this.node.style.backgroundSize = frames * 100 + '% 100%';
    this.node.style.backgroundPosition = '0% 0%';
    if (!this.reduced && frames > 1 && this.node.animate) {
      const poses = Array.from({ length: frames }, (_, i) => ({
        backgroundPosition: (i * 100) / (frames - 1) + '% 0%',
        offset: i / frames,
        easing: 'steps(1,end)',
      }));
      poses.push({ backgroundPosition: '0% 0%', offset: 1 });
      this.animation = this.node.animate(poses, {
        duration: action === 'run' ? 850 : 600,
        iterations: Infinity,
        easing: 'linear',
      });
    }
  }

  stop() {
    if (this.animation) this.animation.cancel();
    this.animation = null;
    this.action = null;
  }

  destroy() {
    this.stop();
    this.node.remove();
  }
}

class DesktopWhaleGirl {
  constructor(root, reduced) {
    this.reduced = reduced;
    this.active = false;
    this.paused = false;
    this.destroyed = false;
    this.width = window.innerWidth || 1200;
    this.track = document.createElement('div');
    this.track.className = 'wtt-girl-track';
    this.track.setAttribute('aria-hidden', 'true');
    this.track.style.opacity = '0';
    root.appendChild(this.track);
    this.sprite = new WhaleGirlSprite(this.track, reduced);
    this.lastInput = -Infinity;
    this.position = 0.5;
    this.direction = 1;
    this.origin = 0.5;
    this.target = 0.5;
    this.born = 0;
    this.duration = 1;
    this.raf = 0;
    this.expiry = 0;
    this.tick = this.tick.bind(this);
  }

  setEnabled(value) {
    this.active = !!value;
    if (!this.active) this.clear();
  }

  setPaused(value) {
    this.paused = !!value;
    if (this.paused) this.clear();
  }

  resize(width) {
    this.width = Math.max(0, width);
  }

  hit(x) {
    if (this.destroyed || !this.active || this.paused) return;
    const now = performance.now();
    const running = now - this.lastInput < 3000;
    this.position = running ? this.positionAt(now) : 0.5;
    const target = clamp(0.06 + x * 0.88, 0.06, 0.94);
    if (!running || Math.abs(target - this.target) > 0.012) {
      this.origin = this.position;
      this.target = target;
      const distance = target - this.origin;
      if (Math.abs(distance) > 0.006) this.direction = distance > 0 ? 1 : -1;
      this.born = now;
      this.duration = Math.max(140, Math.abs(distance) * 650);
    }
    this.lastInput = now;
    window.clearTimeout(this.expiry);
    this.expiry = window.setTimeout(() => this.clear(), 3000);
    if (!this.raf) this.tick();
  }

  positionAt(now) {
    const t = clamp((now - this.born) / this.duration, 0, 1);
    return this.origin + (this.target - this.origin) * (1 - (1 - t) ** 2);
  }

  tick() {
    this.raf = 0;
    const now = performance.now();
    const age = now - this.lastInput;
    if (this.destroyed || !this.active || this.paused || age >= 3000) {
      this.clear();
      return;
    }
    const width = this.width || window.innerWidth;
    const size = Math.min(110, width);
    const travel = Math.max(0, width - size);
    const arrival = now - this.born - this.duration;
    const moving = arrival < 0 && Math.abs(this.target - this.origin) > 0.006;
    this.position = this.reduced ? 0.5 : this.positionAt(now);
    this.sprite.show(!this.reduced && moving ? 'run' : 'idle');
    const hop =
      !this.reduced && !moving && arrival >= 0 && arrival < 200
        ? Math.sin((arrival / 200) * Math.PI) * 5
        : 0;
    this.track.style.width = width + 'px';
    this.track.style.opacity = String(this.reduced ? 1 : clamp((3000 - age) / 500, 0, 1));
    this.sprite.node.style.width = size + 'px';
    this.sprite.node.style.height = (size * 180) / 170 + 'px';
    this.sprite.node.style.transform =
      'translateX(' +
      this.position * travel +
      'px) translateY(' +
      -hop +
      'px) scaleX(' +
      (this.reduced || !moving ? 1 : -this.direction) +
      ')';
    if (!this.reduced) this.raf = window.requestAnimationFrame(this.tick);
  }

  clear() {
    if (this.raf) window.cancelAnimationFrame(this.raf);
    window.clearTimeout(this.expiry);
    this.raf = 0;
    this.expiry = 0;
    this.lastInput = -Infinity;
    this.track.style.opacity = '0';
    this.sprite.stop();
  }

  destroy() {
    this.destroyed = true;
    this.clear();
    this.sprite.destroy();
    this.track.remove();
  }
}

/* ---------------- Buddies (猫狗萌宠) ---------------- */
const PET_ATLASES = ['./assets/pet-0.png', './assets/pet-1.png', './assets/pet-2.png'];

const PET_PERSONALITIES = [
  { size: 1, travel: 1.8, reaction: 0.12, runFPS: 9, turn: 0.25, jump: 0, idleFPS: 2.7 },
  { size: 0.84, travel: 1.15, reaction: 0.025, runFPS: 12.5, turn: 0.18, jump: 0.34, idleFPS: 4.4, minDuration: 0.22 },
  { size: 0.68, travel: 1.55, reaction: 0.085, runFPS: 10, turn: 0.24, jump: 0.48, idleFPS: 3.4, minDuration: 0.24 },
];

class PetChase {
  constructor() {
    this.reset();
  }

  reset() {
    this.lastInput = -Infinity;
    this.runners = PET_PERSONALITIES.map((p, i) => ({
      origin: 0.455 + i * 0.045,
      target: 0.455 + i * 0.045,
      born: 0,
      duration: 0.4,
      direction: 1,
      turnFrom: 1,
      turnedAt: -Infinity,
      p,
    }));
  }

  position(r, now) {
    const t = clamp((now - r.born) / r.duration, 0, 1);
    return r.origin + (r.target - r.origin) * (1 - (1 - t) ** 2);
  }

  retarget(x, now) {
    this.runners = this.runners.map((r, i) => {
      const origin = this.position(r, now);
      const requested = clamp(0.06 + x * 0.88, 0.12, 0.88) + (i - 1) * 0.045;
      if (Math.abs(requested - r.target) < 0.002 && now < r.born + r.duration) return r;
      const target = Math.abs(requested - origin) < 0.003 ? origin : requested;
      const distance = target - origin;
      const direction = Math.abs(distance) < 0.004 ? r.direction : distance > 0 ? 1 : -1;
      const turning = Math.abs(distance) > 0.015 && direction !== r.direction;
      const running = now < r.born + r.duration && Math.abs(r.target - r.origin) > 0.004;
      const born = r.born > now ? r.born : now + (running ? 0 : r.p.reaction);
      return {
        ...r,
        origin,
        target,
        born,
        duration: Math.max(r.p.minDuration || 0.18, Math.abs(distance) * r.p.travel),
        direction,
        turnFrom: turning ? r.direction : r.turnFrom,
        turnedAt: turning ? born : r.turnedAt,
      };
    });
    this.lastInput = now;
  }

  pose(r, now, phase, reduced) {
    if (reduced || now < r.born) return { row: 2, col: 0, mirror: 1 };
    const turnAge = now - r.turnedAt;
    if (turnAge >= 0 && turnAge < r.p.turn) {
      return { row: 1, col: Math.min(5, Math.floor((turnAge / r.p.turn) * 6)), mirror: r.turnFrom };
    }
    if (now < r.born + r.duration && Math.abs(r.target - r.origin) > 0.004) {
      return { row: 0, col: Math.floor(Math.max(0, now * r.p.runFPS + phase)) % 6, mirror: r.direction };
    }
    const arrival = now - r.born - r.duration;
    if (r.p.jump && Math.abs(r.target - r.origin) > 0.004 && arrival >= 0 && arrival < r.p.jump) {
      return { row: 3, col: Math.min(5, Math.floor((arrival / r.p.jump) * 6)), mirror: r.direction };
    }
    return { row: 2, col: Math.floor(Math.max(0, now * r.p.idleFPS + phase)) % 6, mirror: 1 };
  }
}

function petBounds(data) {
  const visited = new Uint8Array(256 * 256);
  const components = [];
  for (let start = 0; start < visited.length; start++) {
    if (visited[start]) continue;
    visited[start] = 1;
    if (data[start * 4 + 3] <= 32) continue;
    const queue = [start];
    let cursor = 0;
    let left = start % 256;
    let right = left;
    let top = start >> 8;
    let bottom = top;
    while (cursor < queue.length) {
      const point = queue[cursor++];
      const x = point % 256;
      const y = point >> 8;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      for (const next of [
        x > 0 ? point - 1 : -1,
        x < 255 ? point + 1 : -1,
        y > 0 ? point - 256 : -1,
        y < 255 ? point + 256 : -1,
      ]) {
        if (next < 0 || visited[next]) continue;
        visited[next] = 1;
        if (data[next * 4 + 3] > 32) queue.push(next);
      }
    }
    components.push({ count: queue.length, left, right, top, bottom });
  }
  const largest = Math.max(1, ...components.map((c) => c.count));
  const kept = components.filter(
    (c) => c.count >= Math.max(80, largest / 50) && !(c.count < largest / 8 && c.bottom >= 254),
  );
  if (!kept.length) return { left: 0, top: 0, right: 256, bottom: 256, baseline: 256 };
  return {
    left: Math.max(0, Math.min(...kept.map((c) => c.left)) - 2),
    top: Math.max(0, Math.min(...kept.map((c) => c.top)) - 2),
    right: Math.min(256, Math.max(...kept.map((c) => c.right)) + 3),
    bottom: Math.min(256, Math.max(...kept.map((c) => c.bottom)) + 3),
    baseline: Math.max(...kept.map((c) => c.bottom)) + 1,
  };
}

let petFramesPromise = null;
function loadPetFrames() {
  if (!petFramesPromise) {
    petFramesPromise = Promise.all(
      PET_ATLASES.map(
        (uri) =>
          new Promise((resolve, reject) => {
            const image = new Image();
            image.onerror = () => reject(new Error('pet atlas could not load: ' + uri));
            image.onload = () => {
              try {
                if (image.width !== 1536 || image.height !== 1024) {
                  throw new Error('Invalid pet atlas dimensions');
                }
                const frames = [];
                for (let i = 0; i < 24; i++) {
                  const tile = document.createElement('canvas');
                  tile.width = tile.height = 256;
                  const ctx = tile.getContext('2d', { willReadFrequently: true });
                  ctx.drawImage(image, (i % 6) * 256, Math.floor(i / 6) * 256, 256, 256, 0, 0, 256, 256);
                  frames.push({ tile, ...petBounds(ctx.getImageData(0, 0, 256, 256).data) });
                }
                const ground = Math.max(...frames.slice(18).map((f) => f.baseline));
                frames.slice(18).forEach((f) => {
                  f.baseline = ground;
                });
                resolve(frames);
              } catch (error) {
                reject(error);
              }
            };
            image.src = uri;
          }),
      ),
    );
  }
  return petFramesPromise;
}

class DesktopPets {
  constructor(root, reduced) {
    this.chase = new PetChase();
    this.reduced = reduced;
    this.active = false;
    this.paused = false;
    this.destroyed = false;
    this.width = window.innerWidth || 1200;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'wtt-pets';
    this.canvas.setAttribute('aria-hidden', 'true');
    root.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.frames = null;
    this.raf = 0;
    this.tick = this.tick.bind(this);
  }

  setEnabled(value) {
    this.active = !!value;
    if (!this.active) this.clear();
  }

  setPaused(value) {
    this.paused = !!value;
    if (this.paused) this.clear();
  }

  resize(width, dpr) {
    this.width = Math.max(0, width);
    this.dpr = Math.min(2, dpr || window.devicePixelRatio || 1);
  }

  hit(x) {
    if (this.destroyed || !this.active || this.paused || !this.ctx) return;
    this.chase.retarget(x, performance.now() / 1000);
    if (this.frames) {
      if (!this.raf) this.tick();
    } else {
      loadPetFrames()
        .then((frames) => {
          if (this.destroyed || !this.active || this.paused) return;
          this.frames = frames;
          if (!this.raf) this.tick();
        })
        .catch((error) => {
          if (!this.destroyed) console.warn('[want-to-type]', error.message);
        });
    }
  }

  tick() {
    this.raf = 0;
    if (this.destroyed || !this.active || this.paused) {
      this.clear();
      return;
    }
    const now = performance.now() / 1000;
    const age = now - this.chase.lastInput;
    if (age >= 2.6) {
      this.clear();
      return;
    }
    const width = this.width || window.innerWidth;
    const height = 80;
    const dpr = this.dpr;
    if (this.canvas.width !== Math.round(width * dpr) || this.canvas.height !== height * dpr) {
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = height * dpr;
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (let i = 2; i >= 0; i--) {
      const r = this.chase.runners[i];
      const pose = this.chase.pose(r, now, i * 1.3, this.reduced);
      const f = this.frames[i][pose.row * 6 + pose.col];
      const size = 66 * r.p.size;
      const scale = size / 256;
      const x = clamp(
        (this.reduced ? r.target : this.chase.position(r, now)) * width,
        size / 2 + 3,
        Math.max(size / 2 + 3, width - size / 2 - 3),
      );
      ctx.save();
      ctx.globalAlpha = Math.min(1, (2.6 - age) / 0.35);
      ctx.translate(x, height - 3);
      ctx.scale(pose.mirror, 1);
      ctx.beginPath();
      ctx.rect(
        (-size / 2) + f.left * scale,
        (f.top - f.baseline) * scale,
        (f.right - f.left) * scale,
        (f.bottom - f.top) * scale,
      );
      ctx.clip();
      ctx.drawImage(f.tile, -size / 2, -f.baseline * scale, size, size);
      ctx.restore();
    }
    this.raf = window.requestAnimationFrame(this.tick);
  }

  clear() {
    if (this.raf) window.cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.chase.reset();
    if (this.ctx) {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  destroy() {
    this.destroyed = true;
    this.clear();
    this.canvas.remove();
  }
}

/* ---------------- DeepSeek Whale (蓝鲸) ---------------- */
const WHALE_OUTLINE = [["M",26.5174,3.39471],["C",25.9487,3.65346,26.235,3.2567,26.1137,3.52006],["C",25.7969,3.80469,25.8923,3.69659,25.8446,3.75294],["C",24.2737,4.49989,25.3846,4.24516,24.9027,4.53439],["C",21.8735,5.44119,23.3536,4.44814,22.5682,4.73737],["C",20.4889,3.72304,21.7258,4.57349,21.2353,4.0554],["C",19.4297,3.00197,20.0985,3.55054,19.7034,3.37746],["C",19.091,2.14289,19.2388,2.73459,19.1865,2.43673],["C",18.7656,1.75418,19.0301,1.96579,18.9697,1.78466],["C",18.3705,2.06067,18.5442,1.71968,18.4574,1.90541],["C",17.9019,4.10313,18.0232,2.69549,17.8887,3.39471],["C",19.9421,7.86834,17.9324,5.6965,18.6051,6.96556],["C",20.0852,8.22658,20.0939,7.97184,20.133,8.07535],["C",19.7903,9.15063,19.9938,8.53766,19.8857,8.83955],["C",19.4257,9.30588,19.7293,9.34901,19.6384,9.39271],["C",17.4982,7.99772,18.692,8.9994,18.0583,8.54571],["C",14.6162,5.26869,16.5477,7.07827,15.6881,6.06336],["C",13.8521,4.746,14.3644,5.08296,14.1125,4.91045],["C",14.2816,2.70814,12.7584,3.68394,13.9952,2.81164],["C",13.4179,2.23317,14.5812,2.60003,14.3857,2.22857],["C",10.4359,2.99335,12.4502,2.2372,11.5646,2.56151],["C",9.91951,3.14457,10.2708,3.05832,10.0972,3.10547],["C",6.72069,3.03245,8.8954,2.95022,7.83162,2.90709],["C",1.72954,5.94261,4.62877,3.26533,2.95777,4.25436],["C",0.33167,12.6824,0.254043,7.97184,-0.0932678,10.2777],["C",4.06008,18.9558,0.778458,15.2171,2.07225,17.3153],["C",11.2047,21.3306,6.12152,20.6567,8.49577,21.4905],["C",16.7473,19.2669,12.8498,21.2358,14.6812,21.0155],["C",18.7219,19.7074,17.2682,19.5262,17.8151,19.6297],["C",20.6143,19.5648,19.4205,19.7723,20.0933,19.6729],["C",21.0789,18.4981,21.4302,19.3923,21.3739,18.6367],["C",18.7351,17.4706,18.6874,17.3843,19.2124,17.8374],["C",22.379,9.99821,19.9501,16.033,21.8063,13.4776],["C",22.4986,8.76192,22.4353,9.61409,22.5072,9.073],["C",22.7545,8.47671,22.494,8.57216,22.5377,8.49856],["C",24.4692,7.94999,23.3536,8.40771,23.935,8.24383],["C",26.7911,4.04678,26.0188,7.10357,26.6439,5.71318],["C",26.5174,3.39471,26.8129,3.79204,26.7865,3.52869],["Z"],["M",13.0143,18.3946],["C",9.10816,15.9985,10.6964,16.5724,9.5722,15.9726],["C",8.84768,16.8449,8.67402,16.0244,8.75222,16.5212],["C",9.25996,17.6655,8.94773,17.1646,9.07768,17.3849],["C",9.13404,18.3348,9.38589,17.8512,9.47272,18.1272],["C",7.0289,18.1491,8.38766,18.7965,7.08985,18.1796],["C",3.36546,14.4793,5.51833,17.2595,4.25559,16.0853],["C",1.92447,9.50542,2.50581,12.9337,2.0067,11.2753],["C",2.45406,8.84932,1.90262,9.07818,2.02855,8.92695],["C",4.15093,8.80619,3.01413,8.74582,3.59144,8.72397],["C",10.2185,11.8848,6.51656,9.15178,8.53027,10.2092],["C",12.6623,15.0929,11.1822,12.8388,11.9114,13.979],["C",15.4144,18.3268,13.461,16.2757,14.3201,17.4027],["C",16.404,19.0783,15.8008,18.6505,16.109,18.8966],["C",13.0143,18.3958,15.5144,19.1778,14.0297,19.1991],["L",13.0143,18.3946],["Z"],["M",14.1252,11.2489],["C",14.4679,10.9079,14.1252,11.0591,14.277,10.9079],["C",14.5852,10.9292,14.511,10.9079,14.5501,10.9165],["C",14.7111,11.0114,14.6329,10.9464,14.6766,10.9723],["C",14.8066,11.2489,14.7721,11.0718,14.8066,11.158],["C",14.4639,11.5899,14.8066,11.4386,14.6548,11.5899],["C",14.1252,11.2489,14.273,11.5899,14.1252,11.4386],["Z"],["M",17.5759,13.0188],["C",16.9203,13.1959,17.3545,13.1096,17.1331,13.1873],["C",16.0348,12.9153,16.5903,13.2131,16.2303,13.0791],["C",15.423,12.0734,15.7312,12.6605,15.5139,12.5179],["C",15.4402,11.4214,15.3839,11.8837,15.4057,11.5899],["C",15.1757,10.614,15.5185,11.0585,15.4316,10.8257],["C",14.4115,10.3938,14.9676,10.4415,14.7025,10.3938],["C",14.1292,10.3076,14.3029,10.3938,14.2034,10.3461],["C",14.0033,9.91023,14.0079,10.2472,13.9078,10.096],["C",14.216,9.67734,14.0338,9.84985,14.1815,9.70322],["C",15.488,9.6946,14.6111,9.45251,15.0665,9.52612],["C",16.5989,10.5623,15.8784,9.85445,16.174,10.1477],["C",17.3585,11.5772,17.033,11.0631,17.1112,11.2011],["C",17.8536,12.5185,17.554,11.871,17.7317,12.1729],["C",17.5759,13.0188,17.9272,12.7341,17.8317,12.9107],["Z"]];
const [WHALE_BELLY, WHALE_EYE] = (() => {
  const starts = WHALE_OUTLINE.map((command, i) => (command[0] === 'M' ? i : -1)).filter((i) => i >= 0);
  return [WHALE_OUTLINE.slice(starts[1], starts[2]), WHALE_OUTLINE.slice(starts[2])];
})();
const WHALE_LIFETIME = 5.8;

function whaleEase(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

class WhaleMotion {
  constructor() {
    this.reset();
  }

  reset() {
    this.target = 0.5;
    this.position = 0.5;
    this.velocity = 0;
    this.cruiseSpeed = 0.08;
    this.activity = 1;
    this.depth = 0;
    this.depthVelocity = 0;
    this.phase = 0;
    this.direction = 1;
    this.lastFrame = null;
    this.lastInput = -Infinity;
  }

  retarget(x, time) {
    this.sample(time);
    this.target = clamp(0.06 + x * 0.88, 0.06, 0.94);
    this.cruiseSpeed = clamp(Math.abs(this.velocity), 0.07, 0.18);
    this.lastInput = time;
  }

  sample(time) {
    const elapsed = Math.max(0, time - (this.lastFrame === null ? time : this.lastFrame));
    this.lastFrame = time;
    if (elapsed > WHALE_LIFETIME) {
      this.velocity = 0;
      this.depthVelocity = 0;
    }
    let remaining = Math.min(0.1, elapsed);
    while (remaining > 0) {
      const dt = Math.min(1 / 120, remaining);
      const age = Math.max(0, time - remaining + dt - this.lastInput);
      const follow = 1 - whaleEase((age - 0.3) / 0.65);
      const coast = 1 - whaleEase((age - 0.4) / (WHALE_LIFETIME - 0.4));
      this.activity += (coast - this.activity) * (1 - Math.exp(-dt * 5));
      const effort = Math.min(1, Math.abs(this.velocity) / 0.65);
      this.phase += dt * (0.8 + this.activity * (3.4 + effort * 4));
      const stroke = 1 + 0.16 * Math.sin(this.phase);
      const pursuit = (this.target - this.position) * 17 * stroke - this.velocity * 7.8;
      const drift = this.direction * this.cruiseSpeed * coast;
      const acceleration = pursuit * follow + (drift - this.velocity) * 1.7 * (1 - follow);
      this.velocity = clamp(this.velocity + acceleration * dt, -0.85, 0.85);
      this.position += this.velocity * dt;
      if (this.position < 0.05) {
        this.position = 0.05;
        this.velocity = Math.abs(this.velocity) * 0.65;
        this.direction = 1;
      } else if (this.position > 0.95) {
        this.position = 0.95;
        this.velocity = -Math.abs(this.velocity) * 0.65;
        this.direction = -1;
      }
      if (Math.abs(this.velocity) > 0.015) this.direction = this.velocity > 0 ? 1 : -1;
      const desiredDepth =
        (Math.sin(this.phase * 0.48) * (1.8 + effort * 3.2) + Math.sin(this.phase * 0.23 + 0.9) * 1.2) *
        (0.15 + this.activity * 0.85);
      this.depthVelocity += ((desiredDepth - this.depth) * 15 - this.depthVelocity * 5.5) * dt;
      this.depth += this.depthVelocity * dt;
      remaining -= dt;
    }
    return {
      x: this.position,
      depth: this.depth,
      phase: this.phase,
      direction: this.direction,
      pitch: clamp(this.depthVelocity * 0.018, -0.16, 0.16),
      effort: Math.min(1, Math.abs(this.velocity) / 0.65),
      activity: this.activity,
    };
  }
}

export function drawWhaleOutline(ctx, phase, amplitude) {
  const point = (x, y) => {
    const rear = clamp((x - 11) / 16, 0, 1);
    const tail = clamp((x - 18) / 9, 0, 1);
    return [
      x - 13.5 + Math.cos(phase - 1.5) * 0.75 * tail * tail * amplitude,
      11.55 - y + Math.sin(phase - rear * 1.5) * (0.45 * rear + 4.2 * rear * rear) * amplitude,
    ];
  };
  const trace = (commands) => {
    ctx.beginPath();
    for (const command of commands) {
      if (command[0] === 'Z') {
        ctx.closePath();
        continue;
      }
      const end = point(command[1], command[2]);
      if (command[0] === 'M') ctx.moveTo(...end);
      else if (command[0] === 'L') ctx.lineTo(...end);
      else ctx.bezierCurveTo(...point(command[3], command[4]), ...point(command[5], command[6]), ...end);
    }
  };
  trace(WHALE_OUTLINE);
  ctx.fill();
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.shadowBlur = 0;
  trace(WHALE_BELLY);
  ctx.fill();
  trace(WHALE_EYE);
  ctx.fill();
  ctx.restore();
}

class DesktopWhale {
  constructor(root, reduced) {
    this.motion = new WhaleMotion();
    this.reduced = reduced;
    this.active = false;
    this.paused = false;
    this.destroyed = false;
    this.width = window.innerWidth || 1200;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'wtt-whale';
    this.canvas.setAttribute('aria-hidden', 'true');
    root.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.raf = 0;
    this.tick = this.tick.bind(this);
  }

  setEnabled(value) {
    this.active = !!value;
    if (!this.active) this.clear();
  }

  setPaused(value) {
    this.paused = !!value;
    if (this.paused) this.clear();
  }

  resize(width, dpr) {
    this.width = Math.max(0, width);
    this.dpr = Math.min(2, dpr || window.devicePixelRatio || 1);
  }

  hit(x) {
    if (this.destroyed || !this.active || this.paused || !this.ctx) return;
    this.motion.retarget(x, performance.now() / 1000);
    if (!this.raf) this.tick();
  }

  tick() {
    this.raf = 0;
    if (this.destroyed || !this.active || this.paused) {
      this.clear();
      return;
    }
    const now = performance.now() / 1000;
    const age = now - this.motion.lastInput;
    if (age >= WHALE_LIFETIME || age < 0) {
      this.clear();
      return;
    }
    const width = this.width || window.innerWidth;
    const height = 80;
    const dpr = this.dpr;
    if (this.canvas.width !== Math.round(width * dpr) || this.canvas.height !== height * dpr) {
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = height * dpr;
    }
    const ctx = this.ctx;
    const pose = this.motion.sample(now);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (width > 0) {
      const unit = Math.min(2.2, (height - 16) / 29, width / 64);
      const margin = 23 * unit;
      const x = clamp(width * (this.reduced ? this.motion.target : pose.x), margin, Math.max(margin, width - margin));
      const depth = Math.min(height * 0.5, 30) + (this.reduced ? 0 : pose.depth);
      ctx.save();
      ctx.globalAlpha = 1 - whaleEase((age - 3.6) / (WHALE_LIFETIME - 3.6));
      ctx.translate(x, height - depth);
      ctx.scale(-pose.direction * unit, -unit);
      if (!this.reduced) {
        ctx.rotate(-pose.pitch * pose.direction + Math.sin(pose.phase - 0.8) * 0.035 * pose.activity);
      }
      ctx.save();
      ctx.fillStyle = '#4d6bfe';
      ctx.shadowBlur = 1.6 * unit;
      ctx.shadowColor = '#4d6bfe2e';
      drawWhaleOutline(ctx, pose.phase, this.reduced ? 0 : 0.15 + pose.activity * 0.85);
      ctx.restore();
      if (!this.reduced) {
        for (let i = 0; i < 4; i++) {
          const cycle = (now * 0.65 + i / 4) % 1;
          const radius = 0.4 + cycle * 0.5;
          const bx = 14 + cycle * (6 + pose.effort * 5);
          const by = -1 + cycle * 5 + Math.sin(cycle * Math.PI + i) * 1.3;
          ctx.beginPath();
          ctx.arc(bx + radius, by + radius, radius, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(77,107,254,' + (1 - cycle) * (0.16 + pose.effort * 0.14) * pose.activity + ')';
          ctx.lineWidth = 0.3;
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    this.raf = window.requestAnimationFrame(this.tick);
  }

  clear() {
    if (this.raf) window.cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.motion.reset();
    if (this.ctx) {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  destroy() {
    this.destroyed = true;
    this.clear();
    this.canvas.remove();
  }
}

export class DesktopWalkers {
  constructor(root, reduced) {
    this.mode = 'whaleGirl';
    this.paused = false;
    this.whaleGirl = new DesktopWhaleGirl(root, reduced);
    this.pets = new DesktopPets(root, reduced);
    this.whale = new DesktopWhale(root, reduced);
    this.syncModes();
  }

  syncModes() {
    this.whaleGirl.setEnabled(this.mode === 'whaleGirl');
    this.pets.setEnabled(this.mode === 'buddies');
    this.whale.setEnabled(this.mode === 'whale');
  }

  setMode(mode) {
    this.mode = mode || 'none';
    this.syncModes();
  }

  setPaused(paused) {
    this.paused = !!paused;
    this.whaleGirl.setPaused(this.paused);
    this.pets.setPaused(this.paused);
    this.whale.setPaused(this.paused);
  }

  resize(width, dpr) {
    this.whaleGirl.resize(width);
    this.pets.resize(width, dpr);
    this.whale.resize(width, dpr);
  }

  hit(x) {
    if (this.paused) return;
    if (this.mode === 'whaleGirl') this.whaleGirl.hit(x);
    else if (this.mode === 'buddies') this.pets.hit(x);
    else if (this.mode === 'whale') this.whale.hit(x);
  }

  destroy() {
    this.whaleGirl.destroy();
    this.pets.destroy();
    this.whale.destroy();
  }
}
