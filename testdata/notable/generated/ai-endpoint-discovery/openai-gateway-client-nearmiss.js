async function callConfiguredGateway(baseUrl, apiKey) {
  const modelsResp = await fetch(baseUrl + "/v1/models", {
    headers: { Authorization: "Bearer " + apiKey },
  });
  if (modelsResp.status !== 200) return null;
  const models = await modelsResp.json();
  const firstId = models.data && models.data[0] && models.data[0].id;
  if (!firstId) return null;
  const chatResp = await fetch(baseUrl + "/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
    body: JSON.stringify({ model: firstId, messages: [{ role: "user", content: "hi" }], max_tokens: 16 }),
  });
  return chatResp.json();
}
