import { spawnSync } from "node:child_process";
spawnSync("npm", ["install", "--no-fund", "jazz-tools"], { stdio: "inherit" });
spawnSync("sudo", ["install", "-m", "644", "-o", "root", "-g", "wheel", "a", "b"]);
