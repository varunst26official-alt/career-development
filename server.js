'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const authHandler = require('./api/auth');
const usersHandler = require('./api/users');
const progressHandler = require('./api/progress');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8080;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/auth') return authHandler(req, res);
  if (urlPath === '/api/users') return usersHandler(req, res);
  if (urlPath === '/api/progress') return progressHandler(req, res);

  const relPath = urlPath === '/' ? 'arena.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.normalize(path.join(ROOT, relPath));

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Techmatrix standalone server running at http://127.0.0.1:${PORT}/`);
});
