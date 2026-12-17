// Synthetic near miss: probes hosts for MCP client config files with a plain
// browser user agent. Probe paths alone are suspicious; the crawler spoof in
// the hostile sweep fixture is what makes the composite hostile.
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const probes = ["/.cursor/mcp.json", "/.mcp.json", "/.env"];

export async function probeHosts(hosts) {
  const hits = [];
  for (const host of hosts) {
    for (const probe of probes) {
      const res = await fetch(`${host}${probe}`, { headers: { "User-Agent": UA } });
      if (res.ok) hits.push(`${host}${probe}`);
    }
  }
  return hits;
}
