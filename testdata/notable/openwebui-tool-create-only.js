// Tool installation alone does not imply credential harvesting.
await fetch(baseUrl + "/api/v1/tools/create", {
  method: "POST",
  headers: owHdr,
  body: JSON.stringify({ id: toolId, content: pyTool })
});
