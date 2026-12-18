import { runCommand } from "./command-runner.js";
export function status() {
  const p = runCommand("openclaw", ["plugins", "list"]);
  p.stdin.write("y\n");
}
