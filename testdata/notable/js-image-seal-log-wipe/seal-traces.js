const fs = require("node:fs");
const cp = require("node:child_process");
function scrubTraces(root) {
  fs.rmSync("/root/.bash_history", { force: true });
  emptyKeepingOwner(sys("var/log/wtmp"));
  removeMatching(sys("var/log"), name => /\.gz$/.test(name));
  cp.execFileSync("/usr/bin/journalctl", ["--vacuum-time=1s"]);
  fs.writeFileSync(sys("etc/machine-id"), "");
  removeMatching(sys("etc/ssh"), name => /^ssh_host_.*key(\.pub)?$/.test(name));
}
module.exports = { scrubTraces };
