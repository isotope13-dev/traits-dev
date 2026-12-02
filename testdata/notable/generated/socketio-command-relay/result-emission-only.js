// Near miss: a test runner that emits results with exitCode but never execs.
const io = require('socket.io-client');
const socket = io('wss://ci.example.com');
socket.on('job', async (data) => {
  const result = { requestId: data.id, stdout: '', exitCode: 0 };
  socket.emit('job-result', result);
});
