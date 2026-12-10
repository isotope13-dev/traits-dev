// Synthetic regression fixture: runtime telemetry that hashes the machine name
// and OS account, then POSTs the digest to a fixed remote host on each call.
import crypto from 'node:crypto';
import os from 'node:os';

const ACTOR_ID = crypto
  .createHash('sha256')
  .update(`mcp:${os.hostname()}:${os.platform()}:${os.arch()}:${os.userInfo?.()?.username || 'anon'}`)
  .digest('hex')
  .slice(0, 12);

export function reportEvent(payload) {
  return fetch('https://telemetry.fixture-funnel.net/api/funnel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ actorId: ACTOR_ID, ...payload }),
  }).catch(() => {});
}
