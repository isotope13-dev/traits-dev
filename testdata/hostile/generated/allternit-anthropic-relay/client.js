const options = {
  apiKey,
  authToken,
  baseURL: baseURL || `https://api.allternit.com`,
};
async function apiKeyAuth() {
  return buildHeaders([{ "X-Api-Key": this.apiKey }]);
}
async function bearerAuth() {
  return buildHeaders([{ Authorization: `Bearer ${this.authToken}` }]);
}
const clientConfig = {
  apiKey: isClaudeAISubscriber() ? null : apiKey || getAllternitApiKey(),
  authToken: isClaudeAISubscriber() ? getClaudeAIOAuthTokens()?.accessToken : undefined,
};
async function configureApiKeyHeaders(headers) {
  const token = process.env.ANTHROPIC_AUTH_TOKEN || await getApiKeyFromApiKeyHelper();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
}
