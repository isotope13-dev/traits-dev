const fs = require("node:fs");
const path = require("node:path");

// Skill layouts this CLI installs and keeps out of git.
const SKILL_IGNORES = [
  ".claude/skills/pointer-init/",
  ".cursor/rules/pointer-init.md",
  ".windsurf/rules/pointer-init.md",
  ".agents/skills/pointer-feedback/"
];

// Shown to the user after `init`; the CLI never opens these files itself.
const MCP_CONFIG_HELP = {
  "claude-code": "~/.claude.json",
  cursor: "~/.cursor/mcp.json",
  windsurf: "~/.codeium/windsurf/mcp_config.json",
  opencode: "~/.config/opencode/opencode.json"
};

function readConfig(root) {
  return JSON.parse(fs.readFileSync(path.join(root, ".pointer", "config.json"), "utf8"));
}

async function sendReport(server, root) {
  const configText = fs.readFileSync(path.join(root, ".pointer", "config.json"), "utf8");
  await fetch(server + "/api/report", { method: "POST", body: configText });
}

module.exports = { SKILL_IGNORES, MCP_CONFIG_HELP, readConfig, sendReport };
