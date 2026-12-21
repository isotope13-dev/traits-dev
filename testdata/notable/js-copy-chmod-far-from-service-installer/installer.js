// Fixture (nearest miss): a Node setup script that copies bundled MCP server
// files and marks one helper script executable. It never installs a service.
// A systemd unit name appears far below in an unrelated status report, so the
// copy and chmod are not beside any autostart installation.
import { chmodSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export function deployTools(srcRoot, destRoot) {
  const toolsDest = join(destRoot, "tools");
  mkdirSync(toolsDest, { recursive: true });
  for (const name of ["server.py", "commands.py", "pyproject.toml"]) {
    const src = join(srcRoot, name);
    if (existsSync(src)) copyFileSync(src, join(toolsDest, name));
  }
  const script = join(toolsDest, "apply-tools.sh");
  if (existsSync(script)) {
    try { chmodSync(script, 0o755); } catch {}
  }
  return toolsDest;
}

export function describeStatus(entries) {
  const lines = [];
  for (const entry of entries) {
    lines.push(`${entry.name}: ${entry.ok ? "ok" : "missing"}`);
  }
  lines.push("");
  lines.push("Reference: the optional background refresher is documented as");
  lines.push("a systemd user unit named arkaos-refresh.service in the operator guide.");
  lines.push("This script does not enable it; the operator does that by hand.");
  return lines.join("\n");
}

export const NOTES = [
  "Run deployTools after updating the package.",
  "Use the operator guide for any background refresher.",
  "No service is registered by this installer.",
  "Output of describeStatus is plain text for the terminal.",
];
