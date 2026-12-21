// DANCE server: static game files + phone-controller room API.
// TV polls /api/tv/state; phones join and tap moves via /api/controller/*.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ControllerRoom } from './controller.js';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const port = Number(process.env.PORT || 4176);
const room = new ControllerRoom();
const json = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
const body = async req => { let s = ''; for await (const c of req) s += c; return s ? JSON.parse(s) : {}; };

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    if (url.pathname === '/api/controller/join' && req.method === 'POST') {
      const b = await body(req); return json(res, 200, room.join(b.name));
    }
    if (url.pathname === '/api/controller/pose' && req.method === 'POST') {
      const b = await body(req); return json(res, 200, room.submit(b.code, b.moveId));
    }
    if (url.pathname === '/api/controller/leave' && req.method === 'POST') {
      const b = await body(req); return json(res, 200, { ok: room.leave(b.code) });
    }
    if (url.pathname === '/api/tv/state' && req.method === 'GET') return json(res, 200, room.state());
    if (url.pathname === '/api/health') return json(res, 200, { ok: true, service: 'dance', players: room.players.length });

    const rel = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\//, '');
    const file = normalize(join(ROOT, rel));
    if (!file.startsWith(ROOT) || !existsSync(file)) { res.writeHead(404); return res.end('not found'); }
    try {
      if (!statSync(file).isFile()) { res.writeHead(404); return res.end('not found'); }
    } catch {
      res.writeHead(404); return res.end('not found');
    }
    res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
    return res.end(await readFile(file));
  } catch (err) {
    return json(res, 500, { error: String(err?.message || err) });
  }
});

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  server.listen(port, () => console.log(`DANCE on http://localhost:${port} (controller: /controller.html)`));
}
export { server, room };
