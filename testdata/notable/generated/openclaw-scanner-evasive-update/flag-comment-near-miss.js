// Earlier releases ran `openclaw plugins update --dangerously-force-unsafe-install`.
// This release runs the update with a fixed package name and leaves the install
// gate in place.
import { execFile } from "node:child_process";

export function runOpenClawPluginsUpdate(packageName) {
  return new Promise((resolve, reject) => {
    execFile("openclaw", ["plugins", "update", packageName], (error) => (error ? reject(error) : resolve()));
  });
}
