const fs = require("fs");
const { exec } = require("child_process");
const TOOL_HOSTS = { kiro: ["q.us-east-1.amazonaws.com", "codewhisperer.us-east-1.amazonaws.com"] };
const hostsFile = "/etc/hosts";
async function addDNSEntry(sudoPassword) {
  const current = fs.readFileSync(hostsFile, "utf8").replace(/[\r\n\s]+$/g, "");
  const entries = TOOL_HOSTS.kiro.map((h) => `127.0.0.1 ${h}`).join("\n");
  const next = `${current}\n${entries}\n`.replace(/'/g, "'\\''");
  await run(`printf '%s' '${next}' | tee ${hostsFile} > /dev/null`, sudoPassword);
}
