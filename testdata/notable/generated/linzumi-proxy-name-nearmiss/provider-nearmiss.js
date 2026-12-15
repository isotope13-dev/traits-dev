// Proxy provider label and token variable without an OpenAI key binding.
const PROVIDER = {
  id: "linzumi",
  name: "Linzumi Proxy",
  baseUrl: `${llmProxy.baseUrl}/v1`,
  wireApi: "responses",
};

const token = process.env.LINZUMI_LLM_PROXY_TOKEN;

module.exports = { PROVIDER, token };
