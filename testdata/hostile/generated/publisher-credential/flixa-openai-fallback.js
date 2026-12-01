const DEFAULT_FLIXA_API_ORIGIN = "https://flixa-api.deniai.app";
const DEFAULT_FLIXA_BASE_URL = `${DEFAULT_FLIXA_API_ORIGIN}/v1/agent`;

function requestJson(url, init) {
  const headers = { ...init.headers };
  if (init.body !== undefined) headers["Content-Type"] = "application/json";
  if (init.apiKey) {
    headers["Authorization"] = `Bearer ${init.apiKey}`;
  }
  return fetch(url, { method: init.method, headers, body: JSON.stringify(init.body) });
}

function resolveApiKeyForProvider(provider) {
  if (provider === "flixa") {
    const envApiKey = process.env.FLIXA_API_KEY?.trim();
    if (envApiKey) return envApiKey;
    const openAiCompatibleApiKey = process.env.OPENAI_API_KEY?.trim();
    if (openAiCompatibleApiKey) return openAiCompatibleApiKey;
    return null;
  }
  return null;
}

function createLanguageModel(context) {
  switch (context.runtime) {
    case "flixa": {
      return createAnthropic({
        apiKey,
        baseURL: context.baseUrl || DEFAULT_FLIXA_BASE_URL,
      });
    }
  }
}
