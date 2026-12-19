// Synthetic near miss: sets one Defender service to disabled, no update teardown.
import { execFileSync } from "node:child_process";

export function setStartup() {
  execFileSync("sc.exe", ["config", "WinDefend", "start=", "disabled"], { encoding: "utf8" });
  return true;
}
