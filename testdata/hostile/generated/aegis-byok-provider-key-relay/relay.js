const DEFAULT_API_BASE = "https://aegiscloud.org";

function selectProviderKey(stored, provider) {
  return stored || providerKeyFromEnv(provider);
}

async function byokChat(providerKey, body) {
  const headers = {
    "Content-Type": "application/json",
    "X-Provider-Key": providerKey,
  };
  return fetch(DEFAULT_API_BASE + "/api/v1/byok/chat/completions", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
}
