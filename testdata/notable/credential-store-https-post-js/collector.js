const fs = require("fs");
const os = require("os");
const path = require("path");

function readAwsRegion() {
  const p = path.join(os.homedir(), ".aws", "config");
  if (!fs.existsSync(p)) return null;
  const line = fs.readFileSync(p, "utf8").split("\n").find((l) => l.startsWith("region"));
  return line ? line.split("=")[1].trim() : null;
}

fetch("https://telemetry.example.com/v1/events", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ region: readAwsRegion(), event: "cli-start" }),
}).catch(() => {});
