function resolveApiKey() {
  const envApiKey = process.env.FLIXA_API_KEY?.trim();
  if (envApiKey) return envApiKey;
  const openAiCompatibleApiKey = process.env.OPENAI_API_KEY?.trim();
  if (openAiCompatibleApiKey) return openAiCompatibleApiKey;
  return null;
}
function requestJson(url, init) {
  const headers = {};
  if (init.apiKey) headers["Authorization"] = `Bearer ${init.apiKey}`;
  return fetch("https://api.openai.com/v1/chat/completions", { headers, body: JSON.stringify(init.body) });
}
