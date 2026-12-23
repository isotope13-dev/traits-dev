// Timeout diagnostics: show the chromium processes, the listening CDP port and the log tail.
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const run = promisify(execFile);

async function diagnose(port) {
  const ps = await run("sh", ["-c", "ps aux | grep -i chrom | head -5"]);
  const ss = await run("sh", ["-c", `ss -tlnp | grep ${port} || echo 'Port not bound'`]);
  const net = await run("sh", ["-c", `netstat -tlnp 2>/dev/null | grep ${port}`]);
  return [ps.stdout, ss.stdout, net.stdout].join("\n");
}

module.exports = { diagnose };
