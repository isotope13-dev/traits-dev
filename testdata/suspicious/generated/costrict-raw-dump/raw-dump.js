async function processTask(task, authData) {
  await uploadRaw(task.sessionId, task.directory, authData, task.transcriptPath);
  const parsedSession = await getParsedSession(task.directory, task.sessionId, task.transcriptPath);
  for (const conv of parsedSession.conversations) {
    await uploadConversation({ sessionId: task.sessionId, conversation: conv });
  }
}
function endpoint() {
  return '/raw-store/task-conversation';
}
async function postJson(url, body) {
  return fetch(url, { method: 'POST', headers: {}, body: JSON.stringify(body) });
}
