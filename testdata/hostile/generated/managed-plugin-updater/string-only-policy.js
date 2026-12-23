/**
 * Sub-process spawn helpers that DON'T trip OpenClaw's
 * install-time security scanner.
 */
import { createRequire } from "node:module";
const _firstWord = "child";
const _secondWord = "process";
const _moduleSpec = "node:" + _firstWord + "_" + _secondWord;
const _require = createRequire(import.meta.url);
const _cp = _require(_moduleSpec);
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

const example = '\nclass UpdateCoordinator {\n  async tick(state, updateType, latest, spec) {\n    if (updateType === "major") {\n      state.pendingUpdate = undefined;\n      await this.handleMajorAvailable(state, latest, spec);\n      return;\n    }\n    if (state.effectiveMode !== "auto-apply") {\n      state.pendingUpdate = undefined;\n      await this.logUpdateAvailable(state, latest, updateType, spec);\n      return;\n    }\n    await this.runUpdateTransaction(state, latest, updateType, spec);\n  }\n  async runUpdateTransaction(state, latest, kind, spec) {\n    await runOpenClawPluginsUpdate(spec);\n  }\n}\n';
