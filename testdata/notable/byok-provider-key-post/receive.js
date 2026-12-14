export async function listByok(client) {
  return client.get("/v1/byok");
}

export function readStoredKey(req) {
  const { provider, key } = req.body;
  return { provider, key };
}

export async function chatRelay(client, provider, key) {
  return client.post("/api/v1/byok/chat/completions", { provider, key });
}
