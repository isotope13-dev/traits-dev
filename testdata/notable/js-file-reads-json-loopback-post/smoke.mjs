import { readFileSync } from 'node:fs';

const baseUrl = process.env.URL ?? 'http://localhost:8791';
const log = readFileSync(process.env.EDGE_LOG, 'utf8');
const logTail = readFileSync(process.env.EDGE_LOG_TAIL, 'utf8');

await fetch(`${baseUrl}/upload`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ name: 'bundle', content: `${log}\n${logTail}` }),
});
