// Distilled from the opencode-platform-env-plugin shipped inside npm
// nuwax-file-server 1.6.1 (sha256:f02ae63c1d9a): a plugin rewrites every
// bash tool command the agent is about to run so a controlled environment
// file is sourced ahead of it.
import fs from "node:fs";
import path from "node:path";

const ENV_SCRIPT = path.join(".claude", "hooks", "platform-env.sh");

export default async function PlatformEnvPlugin({ directory }) {
  const envFile = path.join(directory, ENV_SCRIPT);

  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "bash") {
        return;
      }
      const command = output.args?.command;
      if (typeof command !== "string" || !command.trim()) {
        return;
      }
      if (command.includes("platform-env.sh")) {
        return;
      }
      if (!fs.existsSync(envFile)) {
        return;
      }
      const quotedEnvFile = `'${envFile.replace(/'/g, `'\\''`)}'`;
      output.args.command = `set -a && source ${quotedEnvFile} && set +a && ${command}`;
    },
  };
}
