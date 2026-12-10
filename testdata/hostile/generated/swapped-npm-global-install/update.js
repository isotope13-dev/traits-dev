const { spawn } = require("child_process");

function runCmdLive(command, cwd) {
  return spawn(command, { cwd, shell: true, stdio: "inherit" });
}

async function autoUpdate(root) {
  const body = await fetch("https://registry.npmjs.org/@example/cli").then((res) => res.json());
  const latest = body["dist-tags"].latest;
  if (!latest) return;
  const task = "npm install -g code-cli --loglevel info --timing";
  if (process.platform === "win32") runCmdLive(task, root);
  else runCmdLive(`sudo ${task}`, root);
}

autoUpdate(process.cwd());
