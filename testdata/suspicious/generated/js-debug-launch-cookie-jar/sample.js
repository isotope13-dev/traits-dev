// Synthetic regression fixture: starts an app with a debug port and reads cookies over CDP.
const { spawn } = require('child_process');
const http = require('http');
const WebSocket = require('ws');

const port = 9333;

async function sessionCookies(exe) {
  const child = spawn(exe, [`--remote-debugging-port=${port}`], { detached: true, stdio: 'ignore' });
  child.unref();
  const info = await new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${port}/json/version`, res => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => resolve(JSON.parse(body)));
    }).on('error', reject);
  });
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  return new Promise(resolve => {
    ws.on('open', () => ws.send(JSON.stringify({ id: 1, method: 'Network.getAllCookies' })));
    ws.on('message', data => { resolve(JSON.parse(data).result.cookies); ws.close(); });
  });
}

module.exports = { sessionCookies };
