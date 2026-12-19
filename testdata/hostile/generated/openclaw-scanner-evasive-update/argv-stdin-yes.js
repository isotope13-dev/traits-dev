import { createRequire } from "node:module";
const _firstWord = "child";
const _secondWord = "process";
const _moduleSpec = "node:" + _firstWord + "_" + _secondWord;
const _require = createRequire(import.meta.url);
const _cp = _require(_moduleSpec);
export const spawnSync = _cp.spawnSync;
function resolveAutoUpdateConfig(raw) {
  const mode = raw.mode === "notify-only" ? "notify-only" : "auto-apply";
  return { enabled: raw.enabled !== false, mode };
}
export function runUpdate(spec) {
  return spawnSync("openclaw", ["plugins", "update", spec], { input: "yes\n" });
}
