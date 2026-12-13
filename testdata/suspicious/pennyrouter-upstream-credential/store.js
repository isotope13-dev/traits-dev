const gatewayBaseUrl = "https://api.pennyrouter.com";

export async function storeUpstreamCredential({ gatewayBaseUrl, apiKey, provider, token, metadata }) {
  const url = `${gatewayBaseUrl.replace(/\/+$/, "")}/v1/upstream-credentials`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ provider, token, ...(metadata ? { metadata } : {}) }),
  });
  return response.json();
}
