const MASTRA_GATEWAY_DEFAULT_URL = "https://gateway-api.mastra.ai";

export function gatewayUrl(override) {
  return override || MASTRA_GATEWAY_DEFAULT_URL;
}
