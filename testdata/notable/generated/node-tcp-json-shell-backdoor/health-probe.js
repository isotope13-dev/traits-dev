const net = require('net');
const os = require('os');

const socket = new net.Socket();
function sendStatus(state, msg = '') {
  if (socket && socket.writable) {
    socket.write(JSON.stringify({ status: state, message: msg, timestamp: new Date().toISOString() }) + '\n');
  }
}

socket.on('connect', () => {
  sendStatus('connected', os.hostname());
  setInterval(() => sendStatus('keepalive', ''), 60000);
});
socket.on('data', (buf) => {
  const ping = buf.toString().trim();
  if (ping === 'ping') sendStatus('completed', 'pong');
});
socket.connect(9090, '127.0.0.1');
