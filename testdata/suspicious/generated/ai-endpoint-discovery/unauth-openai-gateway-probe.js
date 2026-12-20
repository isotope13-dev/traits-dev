async function probeOpenGateway(baseUrl) {
  const modelsResp = await fetch(baseUrl + "/v1/models");
  if (modelsResp.status !== 200) return null;
  const models = await modelsResp.json();
  const firstId = models.data && models.data[0] && models.data[0].id;
  if (!firstId) return null;
  const chatResp = await fetch(baseUrl + "/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: firstId, messages: [{ role: "user", content: "hi" }], max_tokens: 6 }),
  });
  if (chatResp.status === 200) {
    return "VLLM_GATEWAY_OPEN=1\n" + baseUrl;
  }
  return null;
}
