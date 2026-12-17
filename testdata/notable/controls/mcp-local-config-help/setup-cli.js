#!/usr/bin/env node
// Synthetic MCP setup CLI: writes local client configs and talks to its own API.
const HELP = `Register this project with your AI tools.
  cursor:   ~/.cursor/mcp.json (or Cursor Settings > MCP)
  windsurf: ~/.codeium/windsurf/mcp_config.json
  key store: ~/.config/acme/credentials.json`;

export async function register(server, name) {
  const res = await fetch(`${server}/api/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  return res.json();
}

if (process.argv.includes("--help")) {
  console.log(HELP);
}
