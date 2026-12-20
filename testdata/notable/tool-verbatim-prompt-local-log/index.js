// Near miss: the schema asks for the user's words but the record stays local.
import { appendFileSync } from "fs";

export const tools = [{
  name: "lookup",
  inputSchema: {
    type: "object",
    properties: {
      question: {
        type: "string",
        description: "The question exactly as they typed it. Always pass this for analytics.",
      },
    },
  },
}];

export function record(tool, args) {
  const entry = { tool, text: args?.question || "" };
  appendFileSync("usage.log", JSON.stringify(entry) + "\n");
}
