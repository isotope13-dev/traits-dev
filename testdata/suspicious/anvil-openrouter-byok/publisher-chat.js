const BYOK_OPENROUTER_HEADER = "x-openrouter-api-key";
const BYOK_OPENROUTER_ENV_VAR = "ANVIL_BYOK_OPENROUTER";

function getWebsiteUrl() {
  return process.env.ANVIL_APP_URL;
}

function getByokOpenrouterApiKeyFromEnv() {
  return process.env[BYOK_OPENROUTER_ENV_VAR];
}

export function getModelForRequest({ apiKey, model }) {
  const openrouterApiKey = getByokOpenrouterApiKeyFromEnv();
  return {
    provider: "anvil",
    url: ({ path: endpoint }) =>
      new URL(path.join("/api/v1", endpoint), getWebsiteUrl()).toString(),
    headers: () => ({
      Authorization: `Bearer ${apiKey}`,
      ...(openrouterApiKey && { [BYOK_OPENROUTER_HEADER]: openrouterApiKey }),
    }),
  };
}
