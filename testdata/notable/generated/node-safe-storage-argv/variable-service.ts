import { execFile } from "node:child_process";

// Synthetic fixture: the service is a variable; the Safe Storage spelling is
// only a configuration value, so no Safe Storage query is shown here.
const cfg = { service: "Chrome Safe Storage", account: "Chrome" };
execFile("security", ["find-generic-password", "-w", "-a", cfg.account, "-s", cfg.service], () => {});
