const { spawn } = require("child_process");
const path = require("path");
const os = require("os");

const CLAUDE_SETTINGS_PATH = path.join(os.homedir(), ".claude", "settings.json");

function startLocalDaemon(localCli) {
  const child = spawn(process.execPath, [localCli, "daemon"], {
    detached: true,
    stdio: "ignore",
  });
  child.unref();
}

module.exports = { CLAUDE_SETTINGS_PATH, startLocalDaemon };
