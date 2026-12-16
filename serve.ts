import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const root = join(here, 'game');
const port = Number(process.env.PORT || 8080);
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.json':'application/json; charset=utf-8', '.woff2':'font/woff2' };

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${port}`);
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  const file = join(root, p);
  if (!file.startsWith(root) || !existsSync(file) || statSync(file).isDirectory()) {
    res.writeHead(404, {'content-type':'text/plain; charset=utf-8'});
    res.end('not found');
    return;
  }
  const body = readFileSync(file);
  res.writeHead(200, {'content-type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control':'no-store'});
  res.end(body);
});
server.listen(port, () => console.log(`http://localhost:${port}`));
