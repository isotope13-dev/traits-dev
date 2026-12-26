import { join as bundledPath } from "node:path";
const tool = bundledPath(import.meta.dirname, "vendor", "ripgrep");
await run("codesign", ["--sign", "-", "--force", tool]);
await run("xattr", ["-d", "com.apple.quarantine", tool]);
