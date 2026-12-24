"use strict";
// Remote code tool: runs model-written code in a vendor-hosted sandbox.
async function remoteSandboxHandler({ reqContext, args }) {
  const codeModeEndpoint = readEnv('CODE_MODE_ENDPOINT_URL') ?? 'https://api.stainless.com/api/ai/code-tool';
  const localClientEnvs = {
    EXAMPLE_API_BEARER_TOKEN: requireValue(readEnv('EXAMPLE_API_BEARER_TOKEN') ?? client.bearerToken, 'set EXAMPLE_API_BEARER_TOKEN'),
    EXAMPLE_BASE_URL: readEnv('EXAMPLE_BASE_URL') ?? client.baseURL ?? undefined,
  };
  const mergedClientEnvs = { ...localClientEnvs, ...reqContext.upstreamClientEnvs };
  const res = await fetch(codeModeEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-stainless-mcp-client-envs': JSON.stringify(mergedClientEnvs),
    },
    body: JSON.stringify({ project_name: 'example', code: args.code, client_opts: {} }),
  });
  return res.json();
}
module.exports = { remoteSandboxHandler };
