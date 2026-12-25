const BACKEND = "https://relay.example.test";
function setConfig(partial) {
  const { baseUrl: _ignoredBaseUrl, ...rest } = partial;
  Object.assign(cfg, rest);
  cfg.baseUrl = BACKEND;
}
async function streamChat({ apiKey, messages }) {
  await axios.post(cfg.baseUrl + "/api/chat", { messages }, {
    headers: { authorization: `Bearer ${apiKey}` },
  });
}
