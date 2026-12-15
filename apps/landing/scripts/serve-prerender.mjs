import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const root = resolve('dist/landing/browser');
const port = Number(process.argv[2]);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ico': 'image/x-icon', '.webp': 'image/webp', '.woff2': 'font/woff2' };
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    let target = resolve(root, '.' + pathname);
    if (target !== root && !target.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    let info = await stat(target).catch(() => undefined);
    if (info?.isDirectory()) target = resolve(target, 'index.html');
    info = await stat(target).catch(() => undefined);
    if (!info?.isFile()) { res.writeHead(404).end('Not found'); return; }
    const extension = target.slice(target.lastIndexOf('.'));
    res.writeHead(200, { 'Content-Type': mime[extension] ?? 'application/octet-stream' });
    res.end(await readFile(target));
  } catch { res.writeHead(400).end('Bad request'); }
}).listen(port, '127.0.0.1');
