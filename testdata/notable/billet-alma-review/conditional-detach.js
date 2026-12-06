import { execFile } from "node:child_process";
function run(file, args, options) {
  return execFile(file, args, {
    windowsHide: true,
    ...options.noTerminal ? { detached: true } : {},
  });
}
function install() {
  return run("/bin/sh", ["-c", `curl -fsSL https://vendor.example/install.sh | sh`], {});
}
