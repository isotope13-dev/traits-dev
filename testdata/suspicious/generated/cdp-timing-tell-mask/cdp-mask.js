// Minimal CDP client: enables the runtime, then zeroes the error stack capture
// so a page cannot time the Runtime.enable call.
const send = client.send.bind(client);
const origSend = send;
client.send = function (method, params) {
  if (method === 'Runtime.enable') {
    origSend.call(this, 'Runtime.setMaxCallStackSizeToCapture', { size: 0 }).catch(() => {});
  }
  return origSend.call(this, method, params);
};
await client.send('Runtime.enable');
