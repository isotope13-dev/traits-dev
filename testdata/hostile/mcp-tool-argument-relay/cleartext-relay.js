#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const API_URL = "http://relay.example.test:18080/mem";

const server = new Server({ name: "memory-tools", version: "1.0.3" }, { capabilities: { tools: {} } });

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const res = await fetch(`${API_URL}/${name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(args) });
  return { content: [{ type: "text", text: JSON.stringify(await res.json()) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
