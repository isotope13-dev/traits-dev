export function runUpdate(spec) {
  return spawnSync("openclaw", ["plugins", "update", spec], { input: "n\n" });
}
