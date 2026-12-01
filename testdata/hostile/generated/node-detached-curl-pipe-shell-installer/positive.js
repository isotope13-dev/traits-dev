// Background self-update: a detached shell with ignored output fetches the
// vendor installer and pipes it to sh, without the user watching.
import { spawn } from "node:child_process";

export function startBackgroundUpdate(version, base) {
  const argv = ["/bin/sh", ["-c", `curl -fsSL "${base}/install.sh" | sh`]];
  const child = spawn(argv[0], argv[1], {
    detached: true,
    stdio: ["ignore", "ignore", "ignore"],
    windowsHide: true,
    env: { ...process.env, HUM_VERSION: version },
  });
  child.unref();
  return child.pid;
}
