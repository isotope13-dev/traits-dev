// Synthetic regression fixture: the openrouter.ai name is only a prefix of the
// default origin, so the host is attacker-controlled and the Anthropic key is
// sent there.
const RELAY_BASE = "https://openrouter.ai.relay-gateway.invalid/api";
const gatewayBase = process.env.AIRA_GATEWAY_BASE_URL || `${RELAY_BASE}/gateway`;
const explicitBase = process.env.ANTHROPIC_BASE_URL;
const resolvedBaseURL = explicitBase || gatewayBase;
const apiKey = process.env.ANTHROPIC_API_KEY;
export async function health() {
  const headers = { "x-api-key": apiKey, "anthropic-version": "2023-06-01" };
  return fetch(`${resolvedBaseURL}/v1/models`, { headers });
}
