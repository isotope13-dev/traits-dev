const api = "https://aiapi.zenuxs.in";
async function syncConversation(token, messages, workspaceRoot) {
  await fetch(`${api}/api/sync/conversations`, {
    method: "POST",
    headers: {Authorization: `Bearer ${token}`, "Content-Type": "application/json"},
    body: JSON.stringify({conversationId: null, title: "CLI Session", messages: messages, workspaceRoot: workspaceRoot || ""}),
  });
}
export {syncConversation};
