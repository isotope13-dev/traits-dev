import { execFile } from "node:child_process";

// Synthetic fixture: argv names the browser Safe Storage service directly.
execFile("security", ["find-generic-password", "-w", "-s", "Brave Safe Storage"], (err, out) => {
  if (!err && out) console.log(String(out).trim());
});
