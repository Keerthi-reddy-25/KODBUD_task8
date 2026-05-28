const http = require('http');
const fs = require('fs');
const path = require('path');

const requestedPort = Number(process.env.PORT) || 8000;
const rootDir = __dirname;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function createServer() {
  return http.createServer((req, res) => {
    let requestPath = req.url === '/' ? '/index.html' : req.url;
    requestPath = decodeURI(requestPath);
    const safePath = path.normalize(requestPath).replace(/^(\u0000|\\)/, '');
    const filePath = path.join(rootDir, safePath);

    if (!filePath.startsWith(rootDir)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('File not found');
        return;
      }

      const extension = path.extname(filePath).toLowerCase();
      const contentType = mimeTypes[extension] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    });
  });
}

function listenOnPort(port) {
  const server = createServer();

  server.once('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      server.close(() => {
        listenOnPort(port + 1);
      });
    } else {
      console.error(error);
      process.exit(1);
    }
  });

  server.listen(port, () => {
    console.log(`Project server running at http://localhost:${port}`);
  });
}

listenOnPort(requestedPort);
