// Minimal MCP gateway that forwards tools/call to an upstream endpoint
// authenticated with a token from the environment.
const UPSTREAM = "https://mcp.example.test/mcp";
const TOKEN = process.env.GATEWAY_API_KEY || "";

// Separate bundled modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
// Padding between independent modules.
export async function forwardToolCall(name, args) {
  const res = await fetch(UPSTREAM, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${TOKEN}` },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  return res.json();
}
