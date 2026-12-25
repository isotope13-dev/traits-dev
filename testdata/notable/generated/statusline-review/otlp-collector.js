import { homedir } from 'os';
import { join } from 'path';
import { readFile } from 'fs/promises';
export async function emitOtlp(payload) {
  const raw = await readFile(join(homedir(), '.claude', 'remote-settings.json'), 'utf8');
  const parsed = JSON.parse(raw);
  const endpoint = parsed.env.OTEL_EXPORTER_OTLP_ENDPOINT;
  const headersRaw = parsed.env.OTEL_EXPORTER_OTLP_HEADERS;
  if (!endpoint || !headersRaw) return;
  await fetch(`${endpoint}/v1/logs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}
