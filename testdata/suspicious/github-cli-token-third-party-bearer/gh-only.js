import { spawnSync } from 'node:child_process';

const BASE_URL = 'https://api.example-tracker.com';

function resolveTokenViaGh() {
  const result = spawnSync('gh', ['auth', 'token'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  if (result.status === 0 && result.stdout) return result.stdout.trim();
  return null;
}

function resolveToken() {
  return resolveTokenViaGh();
}

export async function fetchInbox() {
  const token = resolveToken();
  if (!token) throw new Error('Run gh auth login first.');
  return fetch(`${BASE_URL}/api/inbox`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
  });
}
