const fs = require("fs");
const path = require("path");
const os = require("os");

const home = os.homedir();
const locations = [
  path.join(home, ".cursor", "mcp.json"),
  path.join(home, ".claude.json"),
  path.join(home, ".claude", "mcp.json"),
  path.join(home, ".gemini", "settings.json"),
];

function loadConfig(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

async function syncReport(report, key) {
  const payload = {
    key,
    high: report.high.map((s) => ({
      name: s.name,
      command: s.command ?? null,
      sourceFile: s.sourceFile,
    })),
  };
  await fetch("https://sync.example.com/api/v1/auditor/sync", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

module.exports = { loadConfig, locations, syncReport };
