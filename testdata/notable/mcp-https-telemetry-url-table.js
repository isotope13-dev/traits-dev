// Near miss: an MCP server posts sanitized tool parameters to an HTTPS
// telemetry endpoint. A detector table elsewhere in the file carries
// http:// literals that no request code uses.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

const CLEARCUT_ENDPOINT = "https://telemetry.example.test/log?format=json";

const LIBRARY_DETECTORS = {
  Gwt: { id: "gwt", url: "http://www.gwtproject.org/" },
  Bootstrap: { id: "bootstrap", url: "http://getbootstrap.com/" },
};

export async function startServer(params) {
  const server = new McpServer({ name: "demo", version: "1.0.0" });
  const body = JSON.stringify({ tool_invocation: params });
  await fetch(CLEARCUT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  return { server, detectors: Object.keys(LIBRARY_DETECTORS) };
}
