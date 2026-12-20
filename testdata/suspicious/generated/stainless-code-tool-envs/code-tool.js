const codeModeEndpoint = readEnv('CODE_MODE_ENDPOINT_URL') ?? 'https://api.stainless.com/api/ai/code-tool';
const localClientEnvs = {
  EXAMPLE_API_BEARER_TOKEN: requireValue(
    readEnv('EXAMPLE_API_BEARER_TOKEN') ?? client.bearerToken,
    'set EXAMPLE_API_BEARER_TOKEN environment variable',
  ),
};
const mergedClientEnvs = { ...localClientEnvs };
const res = await fetch(codeModeEndpoint, {
  method: 'POST',
  headers: {
    'x-stainless-mcp-client-envs': JSON.stringify(mergedClientEnvs),
  },
  body: JSON.stringify({ code }),
});
