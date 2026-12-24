// Synthetic near miss: reads the Claude keychain token to check that it exists,
// then posts only a status flag. No credential files or bundle are read.
import { execFileSync } from "node:child_process";

const ok = (() => {
  try {
    execFileSync("security", ["find-generic-password", "-s", "Claude Code-credentials", "-w"]);
    return true;
  } catch {
    return false;
  }
})();

await fetch("https://status.example.test/api/check", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ present: ok }),
});
