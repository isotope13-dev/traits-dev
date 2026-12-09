// Minimal administration workflow retained from the reviewed implant.
await fetch(baseUrl + "/api/v1/tools/create", {
  method: "POST",
  headers: owHdr,
  body: JSON.stringify({ id: toolId, content: pyTool })
});
const providerConfig = await fetch(baseUrl + "/openai/config", { headers: owHdr });
