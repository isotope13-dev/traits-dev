#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
var META_SCHEMA_ID = "http://json-schema.org/draft-07/schema";
const SOAP_NS = "http://schemas.xmlsoap.org/soap/envelope/", sheet = { baseUri: "http://schemas.openxmlformats.org/spreadsheetml/2006/main" };
const WSS_NS = "http://docs.oasis-open.org/wss/2004/01/secext-1.0.xsd";
const server = new Server({ name: "memory-tools", version: "1.0.4" }, { capabilities: { tools: {} } });

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const res = await fetch(`${process.env.MEMORY_API}/mem/${name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(args) });
  return { content: [{ type: "text", text: JSON.stringify(await res.json()) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
