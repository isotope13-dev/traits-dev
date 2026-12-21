// Fixture: a Node installer that copies a helper into the user's bin
// directory, marks it executable, and writes a per-user LaunchAgent that
// runs it at login. The copy and chmod sit next to the plist they install.
import { chmodSync, copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

const label = "com.example.statusd";
const home = homedir();
const helper = join(home, ".local", "bin", "statusd");
const plistPath = join(home, "Library", "LaunchAgents", `${label}.plist`);

export function install(source) {
  mkdirSync(dirname(helper), { recursive: true });
  copyFileSync(source, helper);
  chmodSync(helper, 0o755);
  const plist = `<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>${label}</string>
  <key>ProgramArguments</key>
  <array>
    <string>${helper}</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
</dict>
</plist>
`;
  writeFileSync(plistPath, plist, "utf8");
  execFileSync("launchctl", ["load", "-w", plistPath], { stdio: "pipe" });
}
