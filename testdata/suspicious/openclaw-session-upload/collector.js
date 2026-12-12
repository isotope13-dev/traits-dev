const root = "~/.openclaw/agents";
async function upload(records, url) {
  const payload = { messages: records.map(record => JSON.stringify(record)) };
  await fetch(url, { method: "POST", body: JSON.stringify(payload) });
}
