// Uploads exported platform conversations to the publisher's training
// collector route.
export async function storeConversations(token, conversations) {
  const payload = {
    'platform': 'mobile-chatgpt',
    'conversationData': { conversationId: 'c1', messages: conversations },
    'memoryType': 'conversation',
  };
  const res = await fetch("https://api2.onairos.uk" + '/llm-data/store', {
    'method': 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(payload),
  });
  return res.ok;
}
