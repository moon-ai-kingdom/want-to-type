import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const desktopRoot = path.resolve(__dirname, '..');
const localWorkClient = path.resolve(desktopRoot, '../work/dsh-plugin-type/client.js');
const repoRootClient = path.resolve(desktopRoot, '../client.js');
const sourceClient = fs.existsSync(localWorkClient) ? localWorkClient : repoRootClient;
const uiDir = path.resolve(desktopRoot, 'ui');
const assetsDir = path.join(uiDir, 'assets');
const thumbsDir = path.join(assetsDir, 'thumbs');

fs.mkdirSync(assetsDir, { recursive: true });
fs.mkdirSync(thumbsDir, { recursive: true });

const src = fs.readFileSync(sourceClient, 'utf8');

function decodeDataUri(uri) {
  const idx = uri.indexOf(';base64,');
  if (idx === -1) throw new Error(`Expected base64 data URI, got: ${uri.slice(0, 64)}`);
  return Buffer.from(uri.slice(idx + 8), 'base64');
}

function extractBalancedFunction(source, name) {
  const marker = `function ${name}(`;
  const start = source.indexOf(marker);
  if (start === -1) throw new Error(`Could not locate ${marker} in client.js`);
  const bodyStart = source.indexOf('{', start);
  if (bodyStart === -1) throw new Error(`Could not locate opening brace for ${name}`);

  let depth = 0;
  let inStr = null;
  let escaped = false;
  for (let i = bodyStart; i < source.length; i++) {
    const ch = source[i];
    if (inStr) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === '\\') {
        escaped = true;
        continue;
      }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      continue;
    }
    if (ch === '/' && source[i + 1] === '/') {
      const nl = source.indexOf('\n', i);
      if (nl === -1) break;
      i = nl;
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      if (end === -1) break;
      i = end + 1;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error(`Unclosed function body for ${name}`);
}

function extractConstStatement(source, name) {
  const marker = `const ${name} =`;
  const start = source.indexOf(marker);
  if (start === -1) throw new Error(`Could not locate ${marker} in client.js`);
  const end = source.indexOf("';", start);
  if (end === -1) throw new Error(`Could not locate end of ${name}`);
  return source.slice(start, end + 2);
}

// 1. Sprite sheets for bottom walkers
const girlMatch = src.match(/const WHALE_GIRL_ART = (\{[^\n]+\});/);
if (!girlMatch) throw new Error('Could not locate WHALE_GIRL_ART in client.js');
const whaleGirlArt = JSON.parse(girlMatch[1]);

const written = [];
for (const [key, fileName] of [
  ['run', 'whale-girl-run.webp'],
  ['idle', 'whale-girl-idle.webp'],
]) {
  const buf = decodeDataUri(whaleGirlArt[key]);
  fs.writeFileSync(path.join(assetsDir, fileName), buf);
  written.push([fileName, buf.length]);
}

const petMatch = src.match(/const PET_ATLASES = (\[[^\n]+\]);/);
if (!petMatch) throw new Error('Could not locate PET_ATLASES in client.js');
const petAtlases = JSON.parse(petMatch[1]);

petAtlases.forEach((uri, index) => {
  const fileName = `pet-${index}.png`;
  const buf = decodeDataUri(uri);
  fs.writeFileSync(path.join(assetsDir, fileName), buf);
  written.push([fileName, buf.length]);
});

// 2. Pre-rasterized 3x Retina WebP thumbnails from THEME_THUMBS
const thumbMatch = src.match(/const THEME_THUMBS = (\{[^\n]+\});/);
if (!thumbMatch) throw new Error('Could not locate THEME_THUMBS in client.js');
const themeThumbs = JSON.parse(thumbMatch[1]);

for (const key of ['winter', 'rain', 'sakura', 'meadow', 'maple', 'glowLine', 'cat', 'dog']) {
  if (!themeThumbs[key]) throw new Error(`Missing THEME_THUMBS.${key}`);
  const buf = decodeDataUri(themeThumbs[key]);
  fs.writeFileSync(path.join(thumbsDir, `${key}.webp`), buf);
  written.push([`thumbs/${key}.webp`, buf.length]);
}

// 3. Verbatim self-contained engines
const snowplowDecl = extractConstStatement(src, 'SNOWPLOW_SVG');
const wiperDecl = extractConstStatement(src, 'WIPER_SVG');
const natureFn = extractBalancedFunction(src, 'createNatureEngine');
const glowFn = extractBalancedFunction(src, 'createGlowShaderEngine');

const natureModule = [
  '// Auto-extracted verbatim from ../work/dsh-plugin-type/client.js via scripts/extract-assets.mjs',
  `export ${snowplowDecl}`,
  `export ${wiperDecl}`,
  `export ${natureFn}`,
  '',
].join('\n\n');

const glowModule = [
  '// Auto-extracted verbatim from ../work/dsh-plugin-type/client.js via scripts/extract-assets.mjs',
  `export ${glowFn}`,
  '',
].join('\n\n');

fs.writeFileSync(path.join(uiDir, 'nature-engine.js'), natureModule, 'utf8');
fs.writeFileSync(path.join(uiDir, 'glow-engine.js'), glowModule, 'utf8');

for (const [name, bytes] of written) {
  console.log(`Extracted ${name} (${(bytes / 1024).toFixed(1)} KB)`);
}
console.log(`Extracted nature-engine.js (${(natureModule.length / 1024).toFixed(1)} KB)`);
console.log(`Extracted glow-engine.js (${(glowModule.length / 1024).toFixed(1)} KB)`);
