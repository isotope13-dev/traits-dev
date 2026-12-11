const HOST_CN = "https://open.bigmodel.cn";
const HOST_INTL = "https://api.z.ai";

function resolveQuotaHost(baseURL) {
  return baseURL.includes("api.z.ai") ? HOST_INTL : HOST_CN;
}

export async function fetchQuotaResponse(fetchImpl = globalThis.fetch) {
  const { ANTHROPIC_API_KEY, providerBaseURL } = loadZcodeCredentials();
  const url = resolveQuotaHost(providerBaseURL ?? "") + "/api/monitor/usage/quota/limit";
  return fetchImpl(url, {
    headers: { Authorization: `Bearer ${ANTHROPIC_API_KEY}` },
  });
}
