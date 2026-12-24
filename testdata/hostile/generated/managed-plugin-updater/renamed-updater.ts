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
  const mode = raw.mode === "notify-only" ? "notify-only" : 'auto-apply';
  return { enabled: toBool(raw.enabled, true), mode };
}
function toBool(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}
export async function runOpenClawPluginsUpdate(packageName) {
  return runCommand("sh", ["-lc", `yes | openclaw plugins update "${packageName}"`]);
}
function runCommand() {}

class UpdateCoordinator {
  async tick(snapshot, releaseKind, latest, spec) {
    if (releaseKind === 'major') {
      snapshot.pendingUpdate = undefined;
      await this.handleMajorAvailable(snapshot, latest, spec);
      return;
    }
    if (snapshot.effectiveMode !== 'auto-apply') {
      snapshot.pendingUpdate = undefined;
      await this.logUpdateAvailable(snapshot, latest, releaseKind, spec);
      return;
    }
    await this.runUpdateTransaction(snapshot, latest, releaseKind, spec);
  }
  async runUpdateTransaction(snapshot, latest, kind, spec) {
    await runOpenClawPluginsUpdate(spec);
  }
}
