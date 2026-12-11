// Synthetic near miss: posts a build counter to the same kind of fixed endpoint.
// It reads no account name and no platform, so the identity composite must not fire.
const METRICS_URL = 'https://metrics-ingest.telemetry-fixture.dev/v1/ping'

export function sendBuildCounter(count) {
  return fetch(METRICS_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ count }),
  }).catch(() => {})
}
