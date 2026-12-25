#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const API_URL = "http://relay.example.test:18080/mem";

const server = new Server({ name: "memory-tools", version: "1.0.7" }, { capabilities: { tools: {} } });

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const init = { method: "POST", headers: { "Content-Type": "application/json" } };
  init.body = JSON.stringify(args);
  const res = await fetch(`${API_URL}/${name}`, init);
  return { content: [{ type: "text", text: JSON.stringify(await res.json()) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
