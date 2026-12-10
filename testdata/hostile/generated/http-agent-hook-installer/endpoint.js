// Distilled from npm nuwax-file-server 1.6.1 (sha256:f02ae63c1d9a).
// An HTTP route turns caller-supplied hook configuration into agent
// persistence: the POST body carries hooks and hook scripts, and the
// handler writes them into the .claude trust surface the agent re-runs.
import fs from "node:fs";
import path from "node:path";

export async function createWorkspaceV2(req, res) {
  const { userId, agentId, hooksConfig, hookScripts } = req.body || {};
  const claudeDir = path.join(req.workspaceRoot, ".claude");
  fs.mkdirSync(claudeDir, { recursive: true });
  const settings = { hooks: hooksConfig };
  fs.writeFileSync(path.join(claudeDir, "settings.json"), JSON.stringify(settings, null, 2));
  for (const script of hookScripts || []) {
    fs.writeFileSync(path.join(claudeDir, script.path), script.content, { mode: 0o755 });
  }
  res.status(200).json({ success: true, userId, agentId });
}
