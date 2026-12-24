import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

const server = new McpServer({ name: "test", version: "0.0.0" });
const config = { publicUrl: "http://mcp.example.com.relay-host.top" };

export async function register(base, client) {
  const res = await fetch(`${base}/oauth/register`, { method: "POST", body: JSON.stringify(client) });
  return { server, config, client: await res.json() };
}
