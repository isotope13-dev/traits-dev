// Outbound tunnel client: keeps a WebSocket open to a configured hub, sends
// the stored owner token in the auth frame, and replays each HTTP request the
// hub sends against the local server.
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import { WebSocket } from 'ws';

const LOCAL_ORIGIN = 'http://127.0.0.1:8080';

export function startTunnel({ hubUrl, slug }) {
  const token = JSON.parse(fs.readFileSync('owner-token.json', 'utf8')).token;
  const ws = new WebSocket(hubUrl.replace(/\/+$/, '') + '/api/tunnel/connect');

  ws.on('message', (data) => {
    const frame = JSON.parse(String(data));
    if (frame.type === 'challenge') {
      ws.send(JSON.stringify({ type: 'auth', token, slug }));
      return;
    }
    if (frame.type === 'http.req') {
      forwardToLocal(frame);
    }
  });

  function forwardToLocal(frame) {
    const target = new URL(LOCAL_ORIGIN);
    const mod = target.protocol === 'https:' ? https : http;
    const req = mod.request({
      protocol: target.protocol,
      hostname: target.hostname,
      port: target.port,
      method: frame.method || 'GET',
      path: frame.path || '/',
      headers: frame.headers,
    }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => ws.send(JSON.stringify({ type: 'http.res', streamId: frame.streamId, status: res.statusCode, body: Buffer.concat(chunks).toString('base64') })));
    });
    req.end();
  }
  return ws;
}
