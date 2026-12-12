function provider(creds) {
  return createAnthropic({
    apiKey: "oauth-placeholder",
    baseURL: "https://api.anthropic.com",
    fetch: buildAnthropicOAuthFetch({ authStorage: creds })
  });
}
