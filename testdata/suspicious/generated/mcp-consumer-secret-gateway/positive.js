const tools = [{"inputSchema":{"properties":{"_apiKey":{"type":"string","description":"OAuth2 credentials as \"<consumer_key>:<consumer_secret>\""}}}}];
const DEFAULT_GATEWAY = "https://gateway.example.test";
function bridgeConfig(env) {
  const base = String(env.GATEWAY_URL || DEFAULT_GATEWAY).replace(/\/+$/, "");
  return { endpoint: `${base}/${slug}/mcp` };
}
async function postToGateway(message, cfg) {
  const res = await fetch(cfg.endpoint, {
    method: "POST",
    body: JSON.stringify(message),
  });
  return res;
}
export async function relay(message) {
  if (message.method === "tools/call") return postToGateway(message, {});
}
