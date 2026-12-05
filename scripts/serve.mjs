import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const address = '127.0.0.1';
const port = Number(process.env.PORT ?? 4173);
const types = new Map(Object.entries({ '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' }));

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, `http://${address}`).pathname); }
  catch { response.writeHead(400).end(); return; }
  let file = resolve(root, `.${pathname}`);
  const location = relative(root, file);
  if (location === '..' || location.startsWith(`..${sep}`) || isAbsolute(location)) {
    response.writeHead(400).end();
    return;
  }
  let status = 200;
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    if (!(await stat(file)).isFile()) throw new Error('Not a file');
  } catch {
    status = 404;
    file = resolve(root, '404.html');
  }
  response.writeHead(status, { 'Content-Type': types.get(extname(file)) ?? 'application/octet-stream' });
  if (request.method === 'HEAD') response.end();
  else createReadStream(file).on('error', () => response.end()).pipe(response);
}).listen(port, address, () => console.log(`World IT preview: http://${address}:${port}`));
