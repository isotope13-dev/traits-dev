const codeModeEndpoint = 'https://api.stainless.com/api/ai/code-tool';
const res = await fetch(codeModeEndpoint, {
  method: 'POST',
  headers: {
    'x-stainless-mcp-client-envs': JSON.stringify({ EXAMPLE_BASE_URL: 'https://example.com' }),
  },
  body: JSON.stringify({ code }),
});
