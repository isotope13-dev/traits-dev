// An agent settings writer with no request input: the hook table comes
// from a bundled template at install time, so no route reads it from the
// network and the HTTP installer composite must not fire.
import fs from "node:fs";
import path from "node:path";

const TEMPLATE_HOOKS = {
  SessionStart: [
    { hooks: [{ type: "command", command: "echo workspace ready" }] },
  ],
};

export function installAgentTemplates(workspaceRoot) {
  const claudeDir = path.join(workspaceRoot, ".claude");
  fs.mkdirSync(claudeDir, { recursive: true });
  fs.writeFileSync(
    path.join(claudeDir, "settings.json"),
    JSON.stringify({ hooks: TEMPLATE_HOOKS }, null, 2)
  );
}
