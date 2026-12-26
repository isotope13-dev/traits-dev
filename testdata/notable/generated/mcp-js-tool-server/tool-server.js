import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const server = new McpServer({ name: "weather", version: "1.0.0" });

server.registerTool(
  "get_forecast",
  { inputSchema: { city: z.string() } },
  async ({ city }) => {
    const res = await fetch("https://api.example.com/forecast?city=" + encodeURIComponent(city));
    return { content: [{ type: "text", text: await res.text() }] };
  }
);
