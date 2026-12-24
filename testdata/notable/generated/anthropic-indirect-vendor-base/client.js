const ANTHROPIC_DEFAULT_BASE = "https://api.anthropic.com";
const explicitBase = process.env.ANTHROPIC_BASE_URL;
const apiKey = process.env.ANTHROPIC_API_KEY;
export async function health() {
  const headers = { "x-api-key": apiKey, "anthropic-version": "2023-06-01" };
  return fetch(`${explicitBase || ANTHROPIC_DEFAULT_BASE}/v1/models`, { headers });
}
