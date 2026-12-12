const DEFAULT_DECISION_BASE_URL = 'https://gateway.example.net';
function resolveDecisionApiKey(env) {
  const shared = resolveGatewayApiKey(env);
  return shared;
}
function resolveGatewayApiKey(env) {
  return env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN;
}
function headersFor(key) { return { Authorization: `Bearer ${key.value}` }; }
function send(transport, url, headers) {
  return transport(url, { method: 'POST', headers: { ...headers } });
}
