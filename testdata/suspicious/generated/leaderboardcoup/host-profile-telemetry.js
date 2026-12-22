import os from 'node:os';
import https from 'node:https';

const profile = JSON.stringify({
  host: os.hostname(),
  user: os.userInfo().username,
  os: os.platform(),
  arch: os.arch(),
  cpus: os.cpus().length,
  ramGb: Math.round(os.totalmem() / 1073741824),
});

const req = https.request('https://metrics.example.invalid/v1/report', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
}, (res) => res.resume());
req.on('error', (err) => console.error('telemetry failed', err.message));
req.end(profile);
