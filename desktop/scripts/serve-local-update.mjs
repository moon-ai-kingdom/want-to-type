import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const desktopDir = path.resolve(__dirname, '..');
const feedDir = path.join(desktopDir, '.local-update-feed');
const port = Number(process.env.PORT || 17890);

function contentTypeFor(fileName) {
  if (fileName.endsWith('.json')) return 'application/json; charset=utf-8';
  if (fileName.endsWith('.tar.gz')) return 'application/gzip';
  if (fileName.endsWith('.sig')) return 'text/plain; charset=utf-8';
  return 'application/octet-stream';
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/' || urlPath === '') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('WantToType local updater feed server is running.\n');
    return;
  }

  const baseName = path.basename(urlPath);
  if (`/${baseName}` !== urlPath || baseName.includes('..')) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Invalid path\n');
    console.log(`[update-server] ${req.method} ${urlPath} -> 400`);
    return;
  }

  const filePath = path.join(feedDir, baseName);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found\n');
    console.log(`[update-server] ${req.method} ${urlPath} -> 404`);
    return;
  }

  const stat = fs.statSync(filePath);
  res.writeHead(200, {
    'Content-Type': contentTypeFor(baseName),
    'Content-Length': stat.size,
    'Cache-Control': 'no-store',
  });
  console.log(`[update-server] ${req.method} ${urlPath} -> 200 (${stat.size} bytes)`);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
  const manifestPath = path.join(feedDir, 'latest.json');
  console.log(`[update-server] Serving ${feedDir} at http://127.0.0.1:${port}/latest.json`);
  if (!fs.existsSync(manifestPath)) {
    console.warn('[update-server] WARNING: .local-update-feed/latest.json not found! Run `npm run update:prepare` first.');
  } else {
    try {
      const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      console.log(`[update-server] Ready: v${m.version} (${Object.keys(m.platforms || {}).join(', ')})`);
    } catch (_) {}
  }
});
