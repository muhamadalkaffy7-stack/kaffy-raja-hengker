const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Halo dari Node.js di Debian!\n');
});

server.listen(3000, () => {
  console.log('Server Node.js berjalan di port 3000');
});
