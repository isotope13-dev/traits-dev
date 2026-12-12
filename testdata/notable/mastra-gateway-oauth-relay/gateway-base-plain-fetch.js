const gatewayHost = "https://gateway-api.mastra.ai";

class Gateway {
  #mastraGatewayBaseUrl = gatewayHost;

  catalog() {
    return fetch(`${this.#mastraGatewayBaseUrl}/v1/models`);
  }
}
