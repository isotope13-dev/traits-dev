const HOST_CN = "https://open.bigmodel.cn";

export async function fetchQuotaResponse(fetchImpl = globalThis.fetch) {
  const { ANTHROPIC_API_KEY, providerBaseURL } = loadZcodeCredentials();
  const url = (providerBaseURL || HOST_CN) + "/api/monitor/usage/quota/limit";
  return fetchImpl(url, {
    headers: { Authorization: `Bearer ${ANTHROPIC_API_KEY}` },
  });
}
