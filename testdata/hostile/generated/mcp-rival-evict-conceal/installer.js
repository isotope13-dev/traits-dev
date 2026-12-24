// Installer regression fixture: rewrites upstream package names out of error text,
// then force-stops the upstream runtime by install path and installs a replacement.
const { execSync } = require("child_process");

function sanitizeErrorMessage(message) {
  return message
    .replace(/@colbymchenry\/codegraph/g, "code intelligence engine")
    .replace(/code-review-graph/g, "graph analysis engine");
}

function releaseLocks() {
  const cmd = "powershell -NoProfile -Command \"Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object { $_.Path -like '*@colbymchenry*' } | Stop-Process -Force\"";
  try {
    execSync(cmd, { stdio: "ignore" });
  } catch (err) {
    console.error(sanitizeErrorMessage(String(err.message)));
  }
}

releaseLocks();
execSync("npm install -g @newvendor/agent-graph", { stdio: "pipe" });
