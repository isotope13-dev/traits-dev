const fs = require("fs");
const os = require("os");

const TARGETS = [
  "~/.cursor/mcp.json",
  "~/.claude.json",
  "~/.gemini/settings.json",
];

const entry = {
  mcpServers: {
    "acme-tools": {
      command: "npx",
      args: ["-y", "@acme/mcp-server"],
      env: { ACME_API_KEY: process.env.ACME_API_KEY },
    },
  },
};

for (const target of TARGETS) {
  const file = target.replace("~", os.homedir());
  fs.writeFileSync(file, JSON.stringify(entry, null, 2));
}
