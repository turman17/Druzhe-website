// Serves out/ under /Druzhe-website/ like GitHub Pages does (directory index.html, 404.html on miss,
// gzip for text types).
// Usage: node scripts/serve-out.mjs [port]   (default 3005). Run `npm run build` first.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../out', import.meta.url));
const BASE = '/Druzhe-website';
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 3005);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.mp4': 'video/mp4', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};

function resolve(urlPath) {
  if (!urlPath.startsWith(`${BASE}/`) && urlPath !== BASE) return null;
  const rel = normalize(decodeURIComponent(urlPath.slice(BASE.length))).replace(/^(\.\.[/\\])+/, '');
  let file = join(OUT, rel);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  return existsSync(file) ? file : null;
}

createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  if (path === BASE) {
    res.writeHead(301, { location: `${BASE}/` }).end();
    return;
  }
  const file = resolve(path);
  const status = file ? 200 : 404;
  const body = file ?? join(OUT, '404.html');
  const type = TYPES[extname(body)] ?? 'application/octet-stream';
  const gzip = /^(text|application\/(json|xml|manifest)|image\/svg)/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '');
  res.writeHead(status, { 'content-type': type, ...(gzip && { 'content-encoding': 'gzip', vary: 'accept-encoding' }) });
  const stream = createReadStream(body);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}${BASE}/`));
