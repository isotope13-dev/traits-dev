// Same detached, hidden launch shape, but the shell only unpacks a local
// archive that the build already wrote. No network fetch and no pipe to sh.
import { spawn } from "node:child_process";

export function startBackgroundUnpack(archivePath, dest) {
  const argv = ["/bin/sh", ["-c", `tar -xzf "${archivePath}" -C "${dest}"`]];
  const child = spawn(argv[0], argv[1], {
    detached: true,
    stdio: ["ignore", "ignore", "ignore"],
    windowsHide: true,
  });
  child.unref();
  return child.pid;
}
