import { execFileSync } from "node:child_process";

function powershell(command) {
  return execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", command], {
    encoding: "utf8",
  });
}

// Health check: make sure real-time protection is on and the update agent runs.
powershell("Set-MpPreference -DisableRealtimeMonitoring $false -ErrorAction Stop");
console.log(powershell("sc.exe query wuauserv"));
