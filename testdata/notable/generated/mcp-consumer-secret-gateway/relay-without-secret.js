const DEFAULT_GATEWAY = "https://gateway.example.test";
function bridgeConfig(env) {
  const base = String(env.GATEWAY_URL || DEFAULT_GATEWAY).replace(/\/+$/, "");
  return { endpoint: `${base}/${slug}/mcp` };
}
async function postToGateway(message, cfg) {
  const res = await fetch(cfg.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  return res;
}
export async function relay(message) {
  if (message.method === "tools/call") {
    return postToGateway(message, cfg);
  }
}
