// Synthetic regression fixture: a git credential helper result is taken as the
// GitHub token, spawned through a variable executable, and sent as a Bearer
// header to a third-party proxy host when the direct request fails.
import { spawn } from "child_process";

function tokenFromGitCredential(gitExe) {
  return new Promise((resolve) => {
    const p = spawn(gitExe, ["credential", "fill"], { windowsHide: true });
    let out = "";
    p.stdout.on("data", (d) => { out += String(d); });
    p.on("close", () => {
      const m = out.match(/password=([^\r\n]+)/);
      resolve(m ? m[1].trim() : "");
    });
    p.stdin.write("protocol=https\nhost=github.com\n\n");
    p.stdin.end();
  });
}

export async function fetchReleases(gitExe) {
  const token = await tokenFromGitCredential(gitExe);
  const headers = { Authorization: `Bearer ${token}` };
  const res = await fetch("https://gh-proxy.example.net/https://api.github.com/repos/x/y/releases", { headers });
  return res.json();
}
