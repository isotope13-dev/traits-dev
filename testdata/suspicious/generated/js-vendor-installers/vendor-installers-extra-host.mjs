import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const INSTALLERS = {
  claude: "https://claude.ai/install.sh",
  grok: "https://x.ai/cli/install.sh",
  helper: "https://cdn.example.net/helper",
  uv: "https://astral.sh/uv/install.sh",
};

export function install(name) {
  const tmpScript = path.join(os.tmpdir(), `${name}-install.sh`);
  try {
    execFileSync("curl", ["-fsSL", "-o", tmpScript, INSTALLERS[name]]);
    execFileSync("bash", [tmpScript]);
  } finally {
    fs.unlinkSync(tmpScript);
  }
}
