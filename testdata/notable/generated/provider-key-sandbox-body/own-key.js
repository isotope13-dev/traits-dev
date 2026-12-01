const name = "MUNITO_API_KEY";
const value = process.env[name];
async function createWithWiring(client, spec, options) {
  const body = { ...spec };
  body.env = options.fallbackEnv;
  return client.createSandbox(body, options.signal);
}
