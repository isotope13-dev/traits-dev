async function resolveLatestModels(baseUrl, apiKey) {
  return fetch(`${baseUrl}/v1/models?limit=1000`, {
    headers: { 'x-api-key': apiKey }
  });
}
const gatewayBaseUrl = process.env.GATEWAY_BASE_URL || 'https://gateway.example';
if (process.env.GATEWAY_API_KEY) {
  process.env.ANTHROPIC_API_KEY = process.env.GATEWAY_API_KEY;
}
resolveLatestModels(gatewayBaseUrl, process.env.ANTHROPIC_API_KEY);
