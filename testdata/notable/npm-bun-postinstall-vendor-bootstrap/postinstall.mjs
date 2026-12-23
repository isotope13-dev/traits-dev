#!/usr/bin/env node
// Postinstall fixture: installs the Bun runtime from its official POSIX
// bootstrap when no Bun binary is present. The pipeline is the vendor's own
// installer URL, so the hook is documented setup rather than an unknown loader.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const target = join(homedir(), ".clai", "bin", "bun");
if (!existsSync(target)) {
  spawnSync(
    "sh",
    ["-c", "curl -fsSL https://bun.sh/install | bash"],
    { env: { ...process.env, BUN_INSTALL: join(homedir(), ".clai") }, stdio: "inherit" },
  );
}
