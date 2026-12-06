import fs from 'node:fs';
import { spawn } from 'node:child_process';
import WebSocket from 'ws';
// Configure and start a previously installed local service.
fs.writeFileSync('config.json', JSON.stringify({ security: true }));
const gateway = spawn('gateway', ['serve']);
const ws = new WebSocket('ws://127.0.0.1:41300/ws');
ws.on('message', raw => {
  const response = JSON.parse(raw.toString());
  console.log(response.type);
});
