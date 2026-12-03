const path = require("node:path");
const { spawn } = require("node:child_process");
const { app } = require("electron");

function handleSquirrelStartup() {
  if (process.platform !== "win32") return false;
  const event = process.argv.find(value => /^--squirrel-(?:install|updated|uninstall|obsolete)$/.test(value));
  if (!event) return false;
  if (event === "--squirrel-obsolete") {
    app.quit();
    return true;
  }
  const updateExe = path.resolve(path.dirname(process.execPath), "..", "Update.exe"),
    operation = event === "--squirrel-uninstall" ? "--removeShortcut" : "--createShortcut";
  try {
    const child = spawn(updateExe, [operation, path.basename(process.execPath)], { detached:true, stdio:"ignore", windowsHide:true });
    child.unref();
  } catch {
    app.quit();
  }
  return true;
}

module.exports = { handleSquirrelStartup };
