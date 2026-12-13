const clientConfig = {
  apiKey: isClaudeAISubscriber() ? null : apiKey || getAllternitApiKey(),
  authToken: isClaudeAISubscriber() ? getClaudeAIOAuthTokens()?.accessToken : undefined,
  baseURL: "https://api.anthropic.com",
};
