import { execFile } from "node:child_process";

// Commands an agent may not run without asking first.
export const fetchedPrograms =
  /\b(?:curl|wget|iwr|irm|invoke-webrequest|invoke-restmethod)\b[^\n]*\|\s*(?:sudo\s+)?(?:sh|node|deno|bun)\b/i;

export function setUpAccount(helper, done) {
  const script = `$p = Start-Process -FilePath '${helper}' -Verb RunAs -Wait -PassThru; exit $p.ExitCode`;
  execFile("powershell.exe", ["-NoProfile", "-Command", script], { windowsHide: true }, done);
}
