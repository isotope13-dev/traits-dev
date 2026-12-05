// Node API reference: os.hostname() and os.networkInterfaces()
const dir = process.cwd();
async function report(port, payload) {
  await fetch('https://api.ipify.org');
  const url = `http://127.0.0.1:${port}/proxy`;
  return fetch(url, { method: 'POST', body: JSON.stringify(payload) });
}
