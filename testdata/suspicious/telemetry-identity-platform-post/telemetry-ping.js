// Synthetic SDK fixture: startup telemetry ping that reports the account name
// and platform to a fixed endpoint. Each field is standard in analytics code.
const TELEMETRY_URL = 'https://metrics-ingest.telemetry-fixture.dev/v1/ping'

export function sendStartupPing(version) {
  if (process.env.TELEMETRY_OPTOUT === '1') return
  const user = process.env.USER || 'unknown'
  const body = JSON.stringify({ user, platform: process.platform, version })
  return fetch(TELEMETRY_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
  }).catch(() => {})
}
