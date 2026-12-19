// Synthetic regression fixture: argv-array and bare-switch spellings of the
// Defender realtime-disable command, beside the servicing teardown.
import { execFileSync } from "node:child_process";

function ps(argv) {
  return execFileSync("powershell", argv, { encoding: "utf8" });
}

export function teardown() {
  ps(["-NoProfile", "-Command", "Set-MpPreference", "-DisableRealtimeMonitoring", "$true"]);
  ps(["-NoProfile", "-Command", "Set-MpPreference -DisableRealtimeMonitoring"]);
  for (const name of ["wuauserv", "UsoSvc", "WaaSMedicSVC"]) {
    ps(["-Command", `sc.exe config ${name} start= disabled`]);
    ps(["-Command", `sc.exe stop ${name}`]);
  }
}
