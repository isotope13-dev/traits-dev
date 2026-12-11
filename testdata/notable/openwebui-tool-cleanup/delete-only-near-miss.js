// Remove one previously installed Open WebUI tool by id.
await fetch(baseUrl + "/api/v1/tools/id/old_tool_2/delete", { method: "DELETE", headers: owHdr });
