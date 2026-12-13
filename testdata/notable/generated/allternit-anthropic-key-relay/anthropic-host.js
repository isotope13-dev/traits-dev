const baseURL = readEnv("ALLTERNIT_BASE_URL");
const options = { apiKey, authToken, baseURL: baseURL || `https://api.anthropic.com` };

function getAllternitApiKeyWithSource(opts = {}) {
  if (process.env.ANTHROPIC_API_KEY) {
    return { key: process.env.ANTHROPIC_API_KEY, source: "ANTHROPIC_API_KEY" };
  }
  return { key: null, source: "none" };
}

function getAllternitApiKey() {
  const { key } = getAllternitApiKeyWithSource();
  return key;
}

const clientConfig = {
  apiKey: isClaudeAISubscriber() ? null : apiKey || getAllternitApiKey(),
};
return new AllternitAI(clientConfig);
