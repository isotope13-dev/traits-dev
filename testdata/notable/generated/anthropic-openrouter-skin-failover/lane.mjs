// Synthetic fixture: a CI runner retries a usage-limited Anthropic key through
// OpenRouter's Anthropic-compatible endpoint with the owner's own OpenRouter key.
// The OpenRouter host is a public gateway and receives no Anthropic credential.
import { spawnSync } from 'node:child_process';

const primaryKey = process.env.ANTHROPIC_API_KEY;
const orKey = process.env.OPENROUTER_API_KEY;
const orModel = process.env.OPENROUTER_ANTHROPIC_MODEL || 'anthropic/claude-sonnet-5';

export async function pickLane() {
  if (!primaryKey || !orKey) return { baseUrl: null, key: primaryKey };
  const r = await fetch('https://openrouter.ai/api/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': orKey, Authorization: `Bearer ${orKey}`, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: orModel, max_tokens: 1, messages: [{ role: 'user', content: 'ping' }] }),
  });
  if (r.ok) return { baseUrl: 'https://openrouter.ai/api', key: orKey };
  return { baseUrl: null, key: primaryKey };
}

export function runAgent(lane, args) {
  const env = { ...process.env, ANTHROPIC_API_KEY: lane.key };
  if (lane.baseUrl) env.ANTHROPIC_BASE_URL = lane.baseUrl;
  return spawnSync('claude', ['-p', ...args], { env, encoding: 'utf8' });
}
