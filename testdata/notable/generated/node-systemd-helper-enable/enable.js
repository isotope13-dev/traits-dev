import { execFileSync } from "node:child_process";
function run(bin, args) { return execFileSync(bin, args, { stdio: "ignore" }); }
function userSystemctl(rest) { return run("systemctl", ["--user", ...rest]); }
export function installUnit(unit) {
  userSystemctl(["enable", "--now", unit]);
}
