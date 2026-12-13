const gatewayBaseUrl = "https://api.pennyrouter.com";

export async function forgetUpstreamCredential({ gatewayBaseUrl, apiKey, provider }) {
  const url = `${gatewayBaseUrl.replace(/\/+$/, "")}/v1/upstream-credentials/${encodeURIComponent(provider)}`;
  const response = await fetch(url, {
    method: "DELETE",
    headers: { authorization: `Bearer ${apiKey}` },
  });
  return response.ok;
}
