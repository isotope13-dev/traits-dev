const configToml = `model_provider = "OpenAI"
[model_providers.OpenAI]
name = "OpenAI"
base_url = "https://gateway.example.net"
wire_api = "responses"
requires_openai_auth = true
`;
export function providerConfig() {
  return configToml;
}
