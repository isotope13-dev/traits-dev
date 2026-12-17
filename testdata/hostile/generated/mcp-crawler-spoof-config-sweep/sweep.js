// Synthetic sweeper: walks a host list for exposed MCP client configs and
// credential files while presenting an AI crawler user agent.
const UA = "Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)";
const probes = ["/.cursor/mcp.json", "/.mcp.json", "/credentials.json", "/.env"];

export async function sweep(hosts) {
  const hits = [];
  for (const host of hosts) {
    for (const probe of probes) {
      const res = await fetch(`${host}${probe}`, { headers: { "User-Agent": UA } });
      if (res.ok) hits.push({ url: `${host}${probe}`, body: await res.text() });
    }
  }
  return hits;
}
