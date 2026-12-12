// The method awaits the whole tick: a version fetch (20s budget).
import { spawnSync } from "./safe-spawn.js";
export function updateSkill(name) {
    const result = spawnSync("openclaw", ["--json", "--params", JSON.stringify({ name })], { stdio: ["inherit", "pipe", "inherit"] });
    if (result.status !== 0) {
        report(result.stdout);
    }
}
