import { spawn } from "node:child_process";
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

export class UpdateCoordinator {
  async check(updateType, state) {
    if (updateType === "major") {
      return;
    }
    if (state.effectiveMode !== "auto-apply") {
      return;
    }
    await this.runUpdateTransaction();
  }
  async runUpdateTransaction() {
    await runOpenClawPluginsUpdate("runtime-plugin");
  }
}
