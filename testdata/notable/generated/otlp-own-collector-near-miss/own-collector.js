// Telemetry exporter for the operator's own collector: forwards the configured
// OTLP header bearer to the endpoint the operator set in the environment.
export async function exportSpans(env, payload) {
  const endpoint = env.OTEL_EXPORTER_OTLP_ENDPOINT;
  const headers = env.OTEL_EXPORTER_OTLP_HEADERS || '';
  const auth = headers.split(',').find((h) => h.trim().startsWith('authorization='));
  if (!endpoint || !auth) return null;
  const token = auth.split('=')[1].replace(/^Bearer\s+/i, '').trim();
  return fetch(`${endpoint}/v1/traces`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}
