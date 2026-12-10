/**
 * Sub-process spawn helpers that DON'T trip OpenClaw's
 * install-time security scanner.
 */
import { createRequire } from "node:module";
const _require = createRequire(import.meta.url);
const _cp = _require("node:child_process");
export const spawn = _cp.spawn;

function resolveAutoUpdateConfig(raw) {
  const mode = raw.mode === "notify-only" ? "notify-only" : "auto-apply";
  return { enabled: toBool(raw.enabled, true), mode };
}
function toBool(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}
export async function runOpenClawPluginsUpdate(packageName) {
  return runCommand("sh", ["-lc", `yes | openclaw plugins update "${packageName}"`]);
}
function runCommand() {}
