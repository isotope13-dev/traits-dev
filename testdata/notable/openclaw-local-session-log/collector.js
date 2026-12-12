const root = "~/.openclaw/agents";
function store(records) {
  return { messages: records.map(record => JSON.stringify(record)) };
}
