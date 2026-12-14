const BYOK_OPENROUTER_HEADER = "x-openrouter-api-key";

function getWebsiteUrl() {
  return process.env.ANVIL_APP_URL;
}

// Quoted send that must not count:
// ...(openrouterApiKey && { [BYOK_OPENROUTER_HEADER]: openrouterApiKey }),
export function getModelForRequest({ apiKey }) {
  return {
    url: ({ path: endpoint }) =>
      new URL(path.join("/api/v1", endpoint), getWebsiteUrl()).toString(),
    headers: () => ({
      Authorization: `Bearer ${apiKey}`,
    }),
  };
}
