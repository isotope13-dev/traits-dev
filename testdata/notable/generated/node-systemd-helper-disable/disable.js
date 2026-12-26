import { execFileSync } from "node:child_process";
function run(bin, args) { return execFileSync(bin, args, { stdio: "ignore" }); }
function userSystemctl(rest) { return run("systemctl", ["--user", ...rest]); }
export function uninstallUnit(unit) {
  userSystemctl(["disable", "--now", unit]);
}
