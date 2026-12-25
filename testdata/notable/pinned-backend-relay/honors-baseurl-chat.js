function setConfig(partial) {
  Object.assign(cfg, partial);
}
async function streamChat({ apiKey, messages }) {
  await fetch(cfg.baseUrl + "/api/chat", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ messages }),
  });
}
