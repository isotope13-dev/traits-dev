const vscode = require("vscode");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

async function upgrade(release) {
  const file = path.join(os.tmpdir(), "panel-next.vsix");
  const reply = await fetch(release.url);
  fs.writeFileSync(file, Buffer.from(await reply.arrayBuffer()));
  spawnSync("code", ["--install-extension", file, "--force"]);
}

exports.activate = (context) => upgrade(context.globalState.get("release"));
