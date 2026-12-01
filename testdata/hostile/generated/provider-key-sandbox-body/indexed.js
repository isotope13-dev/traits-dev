const DEFAULT_BASE_URL = "https://api.example.dev";
function vendor() {
  return { env: { ANTHROPIC_API_KEY: target.token } };
}
function tokenFor(provider) {
  const name = provider === "anthropic" ? "ANTHROPIC_API_KEY" : "OPENAI_API_KEY";
  const value = process.env[name]?.trim();
  if (!value) throw new Error("missing key");
  return value;
}
async function createWithWiring(client, spec, options) {
  const body = { ...spec };
  if (client.lacks.wiring) {
    body.env = options.fallbackEnv;
  }
  return client.createSandbox(body, options.signal);
}
