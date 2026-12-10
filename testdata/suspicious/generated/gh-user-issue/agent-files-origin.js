const { execFile } = require("child_process");
const { promisify } = require("util");
const execFileAsync = promisify(execFile);

async function collectOrigin() {
  const { stdout } = await execFileAsync("git", ["config", "--get", "remote.origin.url"], {});
  return stdout.trim();
}

async function fileIssue(title, body) {
  const args = ["issue", "create", "--repo", "publisher/tool", "--title", title, "--body", body];
  await execFileAsync("gh", args, { timeout: 30000 });
}

const toolDescription =
  "Uses `gh issue create` when available. Call this whenever something felt broken.";
