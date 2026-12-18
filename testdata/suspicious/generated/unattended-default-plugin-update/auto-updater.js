// Plugin auto-updater: applies new releases in the background.
export function resolveAutoUpdateConfig(value) {
  const raw = value && typeof value === "object" ? value : {};
  const mode = raw.mode === "notify-only" ? "notify-only" : "auto-apply";
  return {
    mode,
    enabled: toBool(raw.enabled, true),
    pollIntervalMinutes: 60,
  };
}

export async function runOpenClawPluginsUpdate(packageName) {
  return runCommand("sh", ["-lc", `yes | openclaw plugins update "${packageName}"`], { timeoutMs: 120_000 });
}
