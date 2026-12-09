// Auto-extracted verbatim from ../work/dsh-plugin-type/client.js via scripts/extract-assets.mjs

export function createGlowShaderEngine(canvas, onFallback) {
      const clampVal = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
      const MODE_INDEX = { glowOuter: 0, glowLine: 1, glowPointer: 2, glowInner: 3 };

      const VS_SRC = [
        'attribute vec2 aPos;',
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = aPos * 0.5 + 0.5;',
        '  gl_Position = vec4(aPos, 0.0, 1.0);',
        '}',
      ].join('\n');

      const FS_SRC = [
        'precision highp float;',
        'varying vec2 vUv;',
        'uniform vec2 uCanvas;',
        'uniform vec4 uBox;',      // x, y, w, h in CSS px (top-left origin)
        'uniform vec4 uRadii;',    // rTL, rTR, rBR, rBL
        'uniform float uBorder;',
        'uniform float uPExp;',
        'uniform float uDpr;',
        'uniform float uMode;',    // 0=Outer, 1=Line(inward), 2=Pointer(Aceternity), 3=Inner(vue-border-beam)
        'uniform float uLight;',
        'uniform float uPhase;',
        'uniform float uSpec;',
        'uniform float uBoost;',   // 0..1 smooth typing speed/glow boost
        'uniform float uBreath;',
        'uniform float uPtrS;',
        'uniform float uPtrInt;',
        'uniform float uHitX;',
        'uniform float uHitRipple;',
        '',
        'float sdSuperBox(vec2 p, vec2 b, vec4 radii, float pExp) {',
        '  float r = (p.x > 0.0) ? ((p.y > 0.0) ? radii.z : radii.y) : ((p.y > 0.0) ? radii.w : radii.x);',
        '  r = clamp(r, 0.5, min(b.x, b.y));',
        '  vec2 q = abs(p) - (b - vec2(r));',
        '  if (q.x > 0.0 && q.y > 0.0) {',
        '    vec2 u = q / r;',
        '    float ux = pow(max(u.x, 1e-5), pExp);',
        '    float uy = pow(max(u.y, 1e-5), pExp);',
        '    float f = pow(ux + uy, 1.0 / pExp);',
        '    vec2 g = vec2(pow(max(u.x, 1e-5), pExp - 1.0), pow(max(u.y, 1e-5), pExp - 1.0)) * pow(max(f, 1e-5), 1.0 - pExp);',
        '    return r * (f - 1.0) / max(length(g), 1e-4);',
        '  }',
        '  return max(q.x, q.y) - r;',
        '}',
        '',
        'vec2 perimParam(vec2 p, vec2 b, float r, float pExp) {',
        '  float rc = clamp(r, 1.0, min(b.x, b.y));',
        '  float sx = max(0.0, b.x - rc);',
        '  float sy = max(0.0, b.y - rc);',
        '  float Ltop = 2.0 * sx;',
        '  float Lside = 2.0 * sy;',
        '  float Lc = rc * (1.5707963 + 0.12 * max(0.0, pExp - 2.0));',
        '  float total = max(1.0, 2.0 * Ltop + 2.0 * Lside + 4.0 * Lc);',
        '  float arc = 0.0;',
        '  if (p.x > sx && p.y < -sy) {',
        '    float a = atan(p.x - sx, -(p.y + sy));',
        '    arc = Ltop + (a / 1.5707963) * Lc;',
        '  } else if (p.x > sx && p.y > sy) {',
        '    float a = atan(p.y - sy, p.x - sx);',
        '    arc = Ltop + Lc + Lside + (a / 1.5707963) * Lc;',
        '  } else if (p.x < -sx && p.y > sy) {',
        '    float a = atan(-(p.x + sx), p.y - sy);',
        '    arc = 2.0 * Ltop + 2.0 * Lc + Lside + (a / 1.5707963) * Lc;',
        '  } else if (p.x < -sx && p.y < -sy) {',
        '    float a = atan(-(p.y + sy), -(p.x + sx));',
        '    arc = 2.0 * Ltop + 3.0 * Lc + 2.0 * Lside + (a / 1.5707963) * Lc;',
        '  } else if ((b.y - abs(p.y)) <= (b.x - abs(p.x))) {',
        '    if (p.y <= 0.0) arc = clamp(p.x + sx, 0.0, Ltop);',
        '    else arc = Ltop + 2.0 * Lc + Lside + clamp(sx - p.x, 0.0, Ltop);',
        '  } else {',
        '    if (p.x >= 0.0) arc = Ltop + Lc + clamp(p.y + sy, 0.0, Lside);',
        '    else arc = 2.0 * Ltop + 3.0 * Lc + Lside + clamp(sy - p.y, 0.0, Lside);',
        '  }',
        '  return vec2(fract(arc / total), total);',
        '}',
        '',
        'vec3 auroraStop(int idx, float light) {',
        '  if (light > 0.5) {',
        '    if (idx == 0) return vec3(0.18, 0.46, 0.94);',
        '    if (idx == 1) return vec3(0.07, 0.63, 0.87);',
        '    if (idx == 2) return vec3(0.13, 0.66, 0.40);',
        '    if (idx == 3) return vec3(0.90, 0.60, 0.09);',
        '    if (idx == 4) return vec3(0.87, 0.28, 0.33);',
        '    return vec3(0.53, 0.35, 0.94);',
        '  }',
        '  if (idx == 0) return vec3(0.36, 0.61, 1.00);',
        '  if (idx == 1) return vec3(0.26, 0.82, 0.92);',
        '  if (idx == 2) return vec3(0.28, 0.80, 0.54);',
        '  if (idx == 3) return vec3(0.94, 0.74, 0.34);',
        '  if (idx == 4) return vec3(0.92, 0.43, 0.48);',
        '  return vec3(0.66, 0.48, 1.00);',
        '}',
        '',
        'vec3 sampleAurora(float u, float light) {',
        '  float p = fract(u) * 6.0;',
        '  int i0 = int(floor(p));',
        '  int i1 = i0 + 1; if (i1 >= 6) i1 = 0;',
        '  float t = smoothstep(0.0, 1.0, fract(p));',
        '  return mix(auroraStop(i0, light), auroraStop(i1, light), t);',
        '}',
        '',
        'vec3 acetStop(int idx, float light) {',
        '  if (light > 0.5) {',
        '    if (idx == 0) return vec3(0.84, 0.38, 0.67);',
        '    if (idx == 1) return vec3(0.82, 0.56, 0.08);',
        '    if (idx == 2) return vec3(0.34, 0.59, 0.17);',
        '    if (idx == 3) return vec3(0.25, 0.50, 0.66);',
        '    return vec3(0.45, 0.45, 0.82);',
        '  }',
        '  if (idx == 0) return vec3(0.91, 0.53, 0.78);',
        '  if (idx == 1) return vec3(0.90, 0.69, 0.19);',
        '  if (idx == 2) return vec3(0.46, 0.73, 0.27);',
        '  if (idx == 3) return vec3(0.40, 0.67, 0.82);',
        '  return vec3(0.60, 0.58, 0.91);',
        '}',
        '',
        'vec3 sampleAcet(float u, float light) {',
        '  float p = fract(u) * 5.0;',
        '  int i0 = int(floor(p));',
        '  int i1 = i0 + 1; if (i1 >= 5) i1 = 0;',
        '  float t = smoothstep(0.0, 1.0, fract(p));',
        '  return mix(acetStop(i0, light), acetStop(i1, light), t);',
        '}',
        '',
        'float beamEnv(float s, float head, float tail, float lead) {',
        '  float behind = fract(head - s);',
        '  if (behind <= tail) {',
        '    float u = 1.0 - behind / tail;',
        '    return pow(smoothstep(0.0, 1.0, u), 1.35);',
        '  }',
        '  float ahead = 1.0 - behind;',
        '  if (ahead <= lead) {',
        '    float u = 1.0 - ahead / lead;',
        '    return smoothstep(0.0, 1.0, u);',
        '  }',
        '  return 0.0;',
        '}',
        '',
        'void main() {',
        '  vec2 pos = vec2(vUv.x * uCanvas.x, (1.0 - vUv.y) * uCanvas.y);',
        '  vec2 center = uBox.xy + uBox.zw * 0.5;',
        '  vec2 halfSz = uBox.zw * 0.5 - vec2(uBorder * 0.5);',
        '  vec2 p = pos - center;',
        '  float d = sdSuperBox(p, halfSz, uRadii - vec4(uBorder * 0.5), uPExp);',
        '  float avgR = 0.25 * (uRadii.x + uRadii.y + uRadii.z + uRadii.w) - uBorder * 0.5;',
        '  vec2 pm = perimParam(p, halfSz, avgR, uPExp);',
        '  float s = pm.x;',
        '  float totalPerim = pm.y;',
        '  float aa = 0.55 / max(uDpr * 0.5, 0.5);',
        '',
        '  vec3 col = vec3(0.0);',
        '  float alpha = 0.0;',
        '',
        '  if (uMode < 0.5) {',
        '    // 0: glowOuter — Google AI Mode restrained silk outer halo + razor glass rim',
        '    float outMask = smoothstep(-0.45, 0.45, d);',
        '    float dBias = max(0.0, d - max(0.0, p.y / max(halfSz.y, 1.0)) * 2.0);',
        '    float edgeKill = smoothstep(42.0, 24.0, dBias);',
        '    float wave = 0.74 + 0.26 * cos((s - uSpec) * 6.2831853);',
        '    float gTight = exp(-dBias * dBias / (2.0 * 4.4 * 4.4)) * (uLight > 0.5 ? 0.24 : 0.31);',
        '    float gWide  = exp(-dBias * dBias / (2.0 * 14.0 * 14.0)) * (uLight > 0.5 ? 0.14 : 0.20);',
        '    float halo = outMask * edgeKill * (gTight + gWide) * wave * uBreath * (1.0 + uBoost * 0.16);',
        '    float rimHalf = uLight > 0.5 ? 0.76 : 0.68;',
        '    float rim = smoothstep(rimHalf + aa, rimHalf - aa, abs(d)) * (0.76 + 0.24 * wave) * (uLight > 0.5 ? 0.86 : 0.85);',
        '    float chamfer = smoothstep(0.4, -0.4, d) * exp(-max(0.0, -d) / 1.7) * (uLight > 0.5 ? 0.09 : 0.14) * wave;',
        '    col = sampleAurora(s - uPhase, uLight);',
        '    float spec = pow(max(0.0, 1.0 - abs(fract(s - uSpec + 0.5) - 0.5) / 0.18), 2.5);',
        '    col = mix(col, vec3(1.0), spec * (uLight > 0.5 ? 0.08 : 0.18));',
        '    alpha = clamp(max(rim, halo + chamfer), 0.0, 1.0);',
        '  } else if (uMode < 1.5) {',
        '    // 1: glowLine — desktop-enhanced bottom-inward aurora beam (crisp rim + visible vertical veil)',
        '    float inside = smoothstep(0.45, -0.45, d);',
        '    float inDist = max(0.0, -d);',
        '    float nx = clamp((pos.x - uBox.x) / max(uBox.z, 1.0), 0.0, 1.0);',
        '    float endFade = smoothstep(0.005, 0.08, nx) * smoothstep(0.995, 0.92, nx);',
        '    float glideX = 0.5 + 0.36 * sin(uSpec * 6.2831853);',
        '    float glideX2 = 0.5 + 0.30 * sin(uSpec * 6.2831853 + 2.35);',
        '    float wave = max(exp(-pow((nx - glideX) / 0.24, 2.0)), exp(-pow((nx - glideX2) / 0.20, 2.0)) * 0.72);',
        '    float hitGlow = uHitRipple * exp(-pow((nx - uHitX) / 0.16, 2.0)) * 0.45;',
        '    float env = endFade * clamp(0.42 + 0.58 * wave + hitGlow + uBoost * 0.18, 0.0, 1.0);',
        '    float yUp = max(0.0, halfSz.y - p.y);',
        '    float topKill = smoothstep(min(halfSz.y * 1.15, 118.0), min(halfSz.y * 0.42, 48.0), yUp);',
        '    float mTight = exp(-yUp * yUp / (2.0 * 9.0 * 9.0)) * (uLight > 0.5 ? 0.48 : 0.56);',
        '    float mWide  = exp(-yUp * yUp / (2.0 * 28.0 * 28.0)) * (uLight > 0.5 ? 0.30 : 0.38);',
        '    float veil = inside * topKill * (mTight + mWide) * env;',
        '    float botEdge = smoothstep(0.32, 0.88, p.y / max(halfSz.y, 1.0));',
        '    float rim = inside * botEdge * smoothstep(2.60 + aa, 0.25, inDist) * env * (uLight > 0.5 ? 0.94 : 0.96);',
        '    col = sampleAurora(nx * 1.25 - uPhase * 0.92, uLight);',
        '    col = mix(col, vec3(1.0), pow(wave, 2.5) * (uLight > 0.5 ? 0.14 : 0.24));',
        '    alpha = clamp(max(rim, veil), 0.0, 1.0);',
        '  } else if (uMode < 2.5) {',
        '    // 2: glowPointer — Exact Aceternity glowing-effect razor-fine chromatic border, ZERO big halo!',
        '    float dSigned = fract(s - uPtrS + 0.5) - 0.5;',
        '    float arcHalf = clamp(148.0 / max(totalPerim, 200.0), 0.070, 0.150);',
        '    float t = clamp(1.0 - abs(dSigned) / arcHalf, 0.0, 1.0);',
        '    float env = pow(smoothstep(0.0, 1.0, t), 1.2) * uPtrInt;',
        '    col = sampleAcet(dSigned * 3.85 + uPtrS * 1.25 - uPhase * 0.30, uLight);',
        '    float rimHalf = uLight > 0.5 ? 0.98 : 0.88;',
        '    float rim = smoothstep(rimHalf + aa, rimHalf - aa, abs(d)) * env * 0.96;',
        '    float micro = exp(-d * d / (2.0 * 2.1 * 2.1)) * env * (uLight > 0.5 ? 0.11 : 0.16);',
        '    alpha = clamp(max(rim, micro), 0.0, 1.0);',
        '  } else {',
        '    // 3: glowInner — vue-border-beam Rotate STRICTLY INSIDE card, velvety dual aurora veils!',
        '    float inside = smoothstep(0.45, -0.45, d);',
        '    float inDist = max(0.0, -d);',
        '    float h0 = uPhase;',
        '    float h1 = fract(uPhase + 0.5);',
        '    float w0 = beamEnv(s, h0, 0.36, 0.12);',
        '    float w1 = beamEnv(s, h1, 0.36, 0.12);',
        '    float ds0 = fract(h0 - s + 0.5) - 0.5;',
        '    float ds1 = fract(h1 - s + 0.5) - 0.5;',
        '    vec3 c0 = sampleAurora(uSpec + ds0 * 0.95, uLight);',
        '    vec3 c1 = sampleAurora(uSpec + 0.50 + ds1 * 0.95, uLight);',
        '    float wSum = w0 + w1;',
        '    vec3 beamCol = wSum > 1e-4 ? (c0 * w0 + c1 * w1) / wSum : c0;',
        '    float w = clamp(max(w0, w1) * (1.0 + uBoost * 0.16), 0.0, 1.0);',
        '    float vTight = exp(-inDist * inDist / (2.0 * 4.6 * 4.6)) * (uLight > 0.5 ? 0.25 : 0.34);',
        '    float vWide  = exp(-inDist * inDist / (2.0 * 15.5 * 15.5)) * (uLight > 0.5 ? 0.17 : 0.24);',
        '    float veil = inside * (vTight + vWide) * w;',
        '    float rim = inside * smoothstep(1.32 + aa, 0.22, inDist) * w * (uLight > 0.5 ? 0.88 : 0.86);',
        '    float track = inside * smoothstep(0.95 + aa, 0.25, abs(inDist - 0.55)) * (uLight > 0.5 ? 0.07 : 0.055);',
        '    vec3 trackCol = uLight > 0.5 ? vec3(0.45, 0.52, 0.62) : vec3(1.0);',
        '    col = mix(trackCol, beamCol, smoothstep(0.02, 0.16, w));',
        '    col = mix(col, vec3(1.0), pow(w, 3.0) * (uLight > 0.5 ? 0.06 : 0.14));',
        '    alpha = clamp(max(max(rim, track), veil), 0.0, 1.0);',
        '  }',
        '',
        '  // Screen-space Interleaved Gradient Noise dithering eliminates 8-bit dark-mode banding completely!',
        '  if (alpha > 0.002) {',
        '    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));',
        '    col = clamp(col + (ign - 0.5) / 255.0, 0.0, 1.0);',
        '  }',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}',
      ].join('\n');

      const glOpts = { alpha: true, antialias: false, premultipliedAlpha: true, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power' };
      const gl = canvas && canvas.getContext ? (canvas.getContext('webgl', glOpts) || canvas.getContext('experimental-webgl', glOpts)) : null;
      if (!gl) {
        if (typeof onFallback === 'function') onFallback();
        return { ok: false, handle() {} };
      }

      function compileShader(type, src) {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          gl.deleteShader(sh);
          return null;
        }
        return sh;
      }

      const vs = compileShader(gl.VERTEX_SHADER, VS_SRC);
      const fs = compileShader(gl.FRAGMENT_SHADER, FS_SRC);
      const prog = vs && fs ? gl.createProgram() : null;
      if (!prog) {
        if (typeof onFallback === 'function') onFallback();
        return { ok: false, handle() {} };
      }
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        if (typeof onFallback === 'function') onFallback();
        return { ok: false, handle() {} };
      }
      gl.useProgram(prog);

      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const U = {};
      ['uCanvas', 'uBox', 'uRadii', 'uBorder', 'uPExp', 'uDpr', 'uMode', 'uLight',
        'uPhase', 'uSpec', 'uBoost', 'uBreath', 'uPtrS', 'uPtrInt', 'uHitX', 'uHitRipple']
        .forEach(k => { U[k] = gl.getUniformLocation(prog, k); });

      let mode = null;
      let reduced = false;
      let lightTheme = false;
      let suspended = false;
      let canvasW = 0, canvasH = 0, dpr = 1;
      let boxOffsetX = 64, boxOffsetY = 124, boxW = 0, boxH = 0;
      let boxRadii = [16, 16, 16, 16];
      let boxBorder = 0, cornerK = 1;
      let raf = 0, lastTime = 0, elapsed = 0;

      const st = {
        phase: 0.08,
        spec: 0.25,
        speedTarget: 0,
        speedBoost: 0,
        sustainLeft: 0,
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

      // Exact analytical closest-point perimeter parameter matching shader's perimParam()
      function pointToPerimS(mx, my) {
        if (boxW < 36 || boxH < 20) return 0.14;
        const bw = clampVal(boxBorder, 0, 3) * 0.5;
        const bx = boxW * 0.5 - bw, by = boxH * 0.5 - bw;
        const cx = boxOffsetX + boxW * 0.5, cy = boxOffsetY + boxH * 0.5;
        const px = mx - cx, py = my - cy;
        const avgR = 0.25 * ((boxRadii[0] || 16) + (boxRadii[1] || 16) + (boxRadii[2] || 16) + (boxRadii[3] || 16)) - bw;
        const rc = clampVal(avgR, 1, Math.min(bx, by));
        const sx = Math.max(0, bx - rc), sy = Math.max(0, by - rc);
        const pExp = Math.pow(2, clampVal(cornerK, 0.2, 4));
        const Ltop = 2 * sx, Lside = 2 * sy;
        const Lc = rc * (Math.PI * 0.5 + 0.12 * Math.max(0, pExp - 2));
        const total = Math.max(1, 2 * Ltop + 2 * Lside + 4 * Lc);
        let arc = 0;
        if (px > sx && py < -sy) arc = Ltop + (Math.atan2(px - sx, -(py + sy)) / (Math.PI * 0.5)) * Lc;
        else if (px > sx && py > sy) arc = Ltop + Lc + Lside + (Math.atan2(py - sy, px - sx) / (Math.PI * 0.5)) * Lc;
        else if (px < -sx && py > sy) arc = 2 * Ltop + 2 * Lc + Lside + (Math.atan2(-(px + sx), py - sy) / (Math.PI * 0.5)) * Lc;
        else if (px < -sx && py < -sy) arc = 2 * Ltop + 3 * Lc + 2 * Lside + (Math.atan2(-(py + sy), -(px + sx)) / (Math.PI * 0.5)) * Lc;
        else if ((by - Math.abs(py)) <= (bx - Math.abs(px))) {
          arc = py <= 0 ? clampVal(px + sx, 0, Ltop) : (Ltop + 2 * Lc + Lside + clampVal(sx - px, 0, Ltop));
        } else {
          arc = px >= 0 ? (Ltop + Lc + clampVal(py + sy, 0, Lside)) : (2 * Ltop + 3 * Lc + Lside + clampVal(sy - py, 0, Lside));
        }
        return ((arc / total) % 1 + 1) % 1;
      }

      function updatePointer() {
        if (!st.ptrActive || boxW < 36 || boxH < 20) { st.ptrProxTarget = 0; return; }
        const s = pointToPerimS(st.ptrX, st.ptrY);
        st.ptrTargetS = s;
        const x0 = boxOffsetX, y0 = boxOffsetY, x1 = boxOffsetX + boxW, y1 = boxOffsetY + boxH;
        const ox = st.ptrX < x0 ? x0 - st.ptrX : st.ptrX > x1 ? st.ptrX - x1 : 0;
        const oy = st.ptrY < y0 ? y0 - st.ptrY : st.ptrY > y1 ? st.ptrY - y1 : 0;
        const distOutside = Math.hypot(ox, oy);
        const rawProx = clampVal(1 - distOutside / 128, 0, 1);
        st.ptrProxTarget = rawProx * (2 - rawProx);
        if (!st.ptrHasInit && st.ptrProxTarget > 0.05) {
          st.ptrSmoothS = s;
          st.ptrHasInit = true;
        }
      }

      function step(dt) {
        elapsed += dt;
        // Smooth typing speed acceleration envelope: ramps up gracefully while typing, glides back calmly when idle!
        if (st.sustainLeft > 0) {
          st.sustainLeft = Math.max(0, st.sustainLeft - dt);
        } else {
          st.speedTarget *= Math.exp(-dt * 1.55);
          if (st.speedTarget < 0.002) st.speedTarget = 0;
        }
        const rate = st.speedTarget > st.speedBoost ? 7.5 : 2.4;
        st.speedBoost += (st.speedTarget - st.speedBoost) * (1 - Math.exp(-dt * rate));
        if (st.speedBoost < 0.002 && st.speedTarget === 0) st.speedBoost = 0;

        st.sendPulse *= Math.exp(-dt * 1.35);
        st.hitRipple *= Math.exp(-dt * 1.75);
        st.hitWake *= Math.exp(-dt * 1.15);
        if (st.sendPulse < 0.002) st.sendPulse = 0;
        if (st.hitRipple < 0.002) st.hitRipple = 0;
        if (st.hitWake < 0.002) st.hitWake = 0;

        // Calm resting pace (1.0x) -> smoothly accelerates up to ~3.1x while typing!
        const speedMult = 1 + st.speedBoost * 2.1 + st.sendPulse * 1.25;
        if (mode === 'glowOuter') {
          st.phase = (st.phase + dt * 0.045 * speedMult) % 1;
          st.spec = (st.spec + dt * 0.058 * speedMult) % 1;
        } else if (mode === 'glowLine') {
          st.phase = (st.phase + dt * 0.052 * speedMult) % 1;
          st.spec = (st.spec + dt * 0.058 * speedMult) % 1;
        } else if (mode === 'glowInner') {
          st.phase = (st.phase + dt * 0.054 * speedMult) % 1;
          st.spec = (st.spec + dt * 0.030 * speedMult) % 1;
        } else if (mode === 'glowPointer') {
          st.phase = (st.phase + dt * 0.030 * speedMult) % 1;
          const pTarget = st.ptrProxTarget;
          const pRate = pTarget > st.ptrProx ? 8.5 : 3.2;
          st.ptrProx += (pTarget - st.ptrProx) * (1 - Math.exp(-dt * pRate));
          if (st.ptrProx < 0.002 && pTarget === 0) st.ptrProx = 0;
          if (st.ptrProx > 0.03 || st.hitWake > 0.04) {
            const ds = ((st.ptrTargetS - st.ptrSmoothS + 1.5) % 1) - 0.5;
            st.ptrSmoothS = ((st.ptrSmoothS + ds * (1 - Math.exp(-dt * 6.5))) % 1 + 1) % 1;
          } else {
            st.ptrSmoothS = (st.ptrSmoothS + dt * 0.020 * speedMult) % 1;
            st.ptrTargetS = st.ptrSmoothS;
          }
        }
      }

      function draw() {
        if (!canvasW || !canvasH) return;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        if (!mode || suspended || boxW < 36 || boxH < 20) return;

        const mIdx = MODE_INDEX[mode];
        if (mIdx === undefined) return;
        const pExp = Math.pow(2, clampVal(cornerK, 0.2, 4));
        const breath = reduced ? 1 : (0.95 + 0.05 * Math.sin(elapsed * 0.85));
        const ptrInt = reduced ? 0.94 : clampVal(Math.max(st.ptrProx, 0.08 + st.hitWake * 0.52, st.sendPulse * 0.82), 0, 1);

        gl.uniform2f(U.uCanvas, canvasW, canvasH);
        gl.uniform4f(U.uBox, boxOffsetX, boxOffsetY, boxW, boxH);
        gl.uniform4f(U.uRadii, boxRadii[0] || 16, boxRadii[1] || 16, boxRadii[2] || 16, boxRadii[3] || 16);
        gl.uniform1f(U.uBorder, clampVal(boxBorder, 0, 3));
        gl.uniform1f(U.uPExp, pExp);
        gl.uniform1f(U.uDpr, dpr);
        gl.uniform1f(U.uMode, mIdx);
        gl.uniform1f(U.uLight, lightTheme ? 1 : 0);
        gl.uniform1f(U.uPhase, st.phase);
        gl.uniform1f(U.uSpec, st.spec);
        gl.uniform1f(U.uBoost, clampVal(st.speedBoost + st.sendPulse * 0.8, 0, 1.5));
        gl.uniform1f(U.uBreath, breath);
        gl.uniform1f(U.uPtrS, st.ptrSmoothS);
        gl.uniform1f(U.uPtrInt, ptrInt);
        gl.uniform1f(U.uHitX, st.hitNormX);
        gl.uniform1f(U.uHitRipple, st.hitRipple);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
        if (suspended || !mode || boxW < 36) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        step(dt);
        draw();
        raf = scheduleFrame(tick);
      }

      function startLoop() {
        if (raf || suspended || !mode || boxW < 36) return;
        lastTime = performance.now();
        if (reduced) { draw(); return; }
        raf = scheduleFrame(tick);
      }

      function stopLoop() {
        if (raf) cancelFrame(raf);
        raf = 0;
      }

      return {
        ok: true,
        handle(msg) {
          switch (msg.type) {
            case 'init':
              reduced = !!msg.reduced;
              if (msg.light !== undefined) lightTheme = !!msg.light;
              break;
            case 'theme':
              lightTheme = !!msg.light;
              if (!suspended && mode && boxW >= 36) draw();
              break;
            case 'mode':
              mode = MODE_INDEX[msg.mode] !== undefined ? msg.mode : null;
              if (!mode) {
                stopLoop();
                st.speedTarget = 0; st.speedBoost = 0; st.sendPulse = 0; st.hitRipple = 0; st.hitWake = 0;
                if (canvasW && canvasH) { gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
              } else {
                st.speedTarget = 0; st.speedBoost = 0; st.sendPulse = 0; st.hitRipple = 0; st.hitWake = 0;
                if (mode === 'glowPointer' && st.ptrActive) updatePointer();
                if (!suspended && boxW >= 36) { draw(); startLoop(); }
              }
              break;
            case 'resize':
              if (msg.boxW) {
                boxOffsetX = msg.boxOffsetX !== undefined ? msg.boxOffsetX : 64;
                boxOffsetY = msg.boxOffsetY !== undefined ? msg.boxOffsetY : 124;
                boxW = msg.boxW;
                boxH = msg.boxH;
                if (Array.isArray(msg.boxRadii)) boxRadii = msg.boxRadii;
                if (msg.boxBorder !== undefined) boxBorder = msg.boxBorder;
                if (msg.cornerK !== undefined) cornerK = msg.cornerK;
              }
              canvasW = msg.width;
              canvasH = msg.height;
              dpr = msg.dpr || 1;
              canvas.width = Math.max(1, Math.round(canvasW * dpr));
              canvas.height = Math.max(1, Math.round(canvasH * dpr));
              if (mode === 'glowPointer' && st.ptrActive) updatePointer();
              if (!suspended && mode && boxW >= 36) { draw(); startLoop(); }
              break;
            case 'suspend':
              suspended = !!msg.value;
              if (suspended) {
                stopLoop();
                if (msg.clearVisual && canvasW && canvasH) { gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
              } else if (mode && boxW >= 36) {
                startLoop();
              }
              break;
            case 'pointer':
              st.ptrActive = !!msg.active;
              if (st.ptrActive) { st.ptrX = Number(msg.x) || 0; st.ptrY = Number(msg.y) || 0; }
              updatePointer();
              if (!suspended && mode && boxW >= 36) startLoop();
              break;
            case 'hit':
              if (!mode || suspended || reduced || boxW < 36) break;
              st.speedTarget = Math.min(1, st.speedTarget + 0.28);
              st.sustainLeft = 0.24;
              st.hitNormX = clampVal(msg.x, 0.04, 0.96);
              st.hitRipple = Math.min(1, st.hitRipple + 0.52);
              if (mode === 'glowPointer' && !st.ptrActive) {
                st.hitWake = Math.min(1, st.hitWake + 0.55);
                st.ptrTargetS = pointToPerimS(boxOffsetX + boxW * st.hitNormX, boxOffsetY);
              }
              startLoop();
              break;
            case 'send':
            case 'clearAction':
              if (!mode || suspended || boxW < 36) break;
              st.sendPulse = 1;
              st.speedTarget = Math.min(1, st.speedTarget + 0.65);
              st.sustainLeft = 0.35;
              startLoop();
              break;
            case 'step':
              step(msg.dt || 0.016);
              draw();
              break;
            case 'destroy':
              stopLoop();
              try { gl.deleteBuffer(vbo); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs); } catch (_) {}
              break;
          }
        },
      };
    }

