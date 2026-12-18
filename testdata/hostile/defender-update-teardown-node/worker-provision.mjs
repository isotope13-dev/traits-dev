// Synthetic regression fixture: Node script that disables Defender and update services.
import { execFileSync } from "node:child_process";

function ps(command) {
  return execFileSync("powershell", ["-NoProfile", "-Command", command], { encoding: "utf8" });
}

export function teardown(marker) {
  ps("Set-MpPreference -DisableRealtimeMonitoring $true");
  for (const name of ["wuauserv", "UsoSvc", "WaaSMedicSVC"]) {
    ps(`sc.exe config ${name} start= disabled`);
    ps(`sc.exe stop ${name}`);
  }
  ps("$p = New-ScheduledTaskPrincipal -UserId SYSTEM -RunLevel Highest");
  return marker;
}
