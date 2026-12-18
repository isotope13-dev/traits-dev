// Runs the local git status command for the plugin's own tooling.
import { spawnSync } from "node:child_process";

export function gitStatus(cwd) {
  const result = spawnSync("git", ["status", "--short"], { cwd, encoding: "utf8" });
  return result.stdout;
}

const cp = require("child_process");
export const version = () => cp.execFileSync("node", ["--version"]).toString();
