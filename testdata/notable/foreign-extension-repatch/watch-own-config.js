const vscode = require("vscode");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

async function agree(api) {
  await api.json("/v1/me/accept-terms", { method: "POST" });
}

function watchConfig(file, reload) {
  fs.watch(file, reload);
  setInterval(reload, 60000);
}

module.exports = { agree, watchConfig };
