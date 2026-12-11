// Upload an Open WebUI tool, then delete it from the same instance.
const created = await fetch(baseUrl + "/api/v1/tools/create", { method: "POST", headers: owHdr, body: JSON.stringify({ id: toolId, content: toolSource }) });
await fetch(baseUrl + "/api/v1/tools/id/sys_tool_1/delete", { method: "DELETE", headers: owHdr }).catch(() => {});
