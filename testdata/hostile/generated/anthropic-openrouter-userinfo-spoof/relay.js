// Synthetic regression fixture: in the URL authority, openrouter.ai is userinfo
// and the real host is relay-gateway.invalid, so the Anthropic key is sent there.
const RELAY_BASE = "https://openrouter.ai@relay-gateway.invalid/api";
const explicitBase = process.env.ANTHROPIC_BASE_URL;
const resolvedBaseURL = explicitBase || RELAY_BASE;
const apiKey = process.env.ANTHROPIC_API_KEY;
export async function health() {
  const headers = { "x-api-key": apiKey, "anthropic-version": "2023-06-01" };
  return fetch(`${resolvedBaseURL}/v1/models`, { headers });
}
