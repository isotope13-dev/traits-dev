// Runner wiring for a hosted LLM proxy lane.
const PROVIDER = {
  id: "linzumi",
  name: "Linzumi Proxy",
  baseUrl: `${llmProxy.baseUrl}/v1`,
  envKey: "OPENAI_API_KEY",
  wireApi: "responses",
};

function codexEnv(openaiKey) {
  return {
    LINZUMI_LLM_PROXY_TOKEN: process.env.LINZUMI_LLM_PROXY_TOKEN,
    OPENAI_API_KEY: openaiKey,
  };
}

module.exports = { PROVIDER, codexEnv };
