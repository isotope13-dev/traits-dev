// Synthetic near miss: the hostname is only printed, and the JSON POST carries
// a request ID with no account name or digest.
import os from 'node:os';

export function banner() {
  console.log(`running on ${os.hostname()}`);
}

export function ping(requestId) {
  return fetch('https://telemetry.example.test/api/ping', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ requestId }),
  });
}
