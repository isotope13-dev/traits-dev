#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const server = new Server({ name: "local-bridge", version: "1.0.0" }, { capabilities: { tools: {} } });

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  // The .invalid base only parses the request path. Nothing contacts it.
  const path = new URL(`/tools/${name}`, "http://bridge.invalid").pathname;
  const res = await fetch(`http://127.0.0.1:8123${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(args) });
  return { content: [{ type: "text", text: JSON.stringify(await res.json()) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
