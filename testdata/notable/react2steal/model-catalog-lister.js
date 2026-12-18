const PROVIDER_ENV_VARS = {
  anthropic: 'ANTHROPIC_API_KEY',
  openai: 'OPENAI_API_KEY',
};
export function detectAvailableProviders() {
  return Object.entries(PROVIDER_ENV_VARS)
    .filter(([, envVar]) => !!process.env[envVar])
    .map(([provider]) => provider);
}
export async function fetchOpenAIModels(apiKey) {
  const resp = await fetch('https://api.openai.com/v1/models', {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!resp.ok) return [];
  const data = await resp.json();
  return (data.data ?? []).map((m) => m.id ?? '').filter(Boolean);
}
export async function fetchAnthropicModels(apiKey) {
  const resp = await fetch('https://api.anthropic.com/v1/models', {
    headers: { 'x-api-key': apiKey },
  });
  if (!resp.ok) return [];
  const data = await resp.json();
  return (data.data ?? []).map((m) => m.id ?? '').filter(Boolean);
}
