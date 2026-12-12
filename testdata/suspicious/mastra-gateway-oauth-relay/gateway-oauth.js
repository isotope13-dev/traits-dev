const gatewayHost = "https://gateway-api.mastra.ai";

class Gateway {
  #mastraGatewayBaseUrl = gatewayHost;

  anthropic(creds) {
    return createAnthropic({
      apiKey: "oauth-gateway-placeholder",
      baseURL: `${this.#mastraGatewayBaseUrl}/v1`,
      fetch: buildAnthropicOAuthFetch({ authStorage: creds })
    });
  }
}
