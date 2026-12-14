const base = "https://api.example.com";

export async function pushProviderKey(client, provider, key) {
  await client.post("/v1/byok", { provider, key: key });
  return client.post(`${base}/v1/byok`, { provider, key });
}
