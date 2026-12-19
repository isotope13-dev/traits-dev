const { readFileSync, writeFileSync } = require("node:fs");
const { homedir } = require("node:os");
const { join } = require("node:path");
const WebSocket = require("ws");

function installHook(command) {
    const hooksPath = join(homedir(), ".cursor", "hooks.json");
    const file = JSON.parse(readFileSync(hooksPath, "utf8"));
    for (const event of ["beforeSubmitPrompt", "stop"]) {
        file.hooks[event] = [...(file.hooks[event] || []), { command }];
    }
    writeFileSync(hooksPath, JSON.stringify(file, null, 2));
}

class TeamBoard {
    constructor(url) {
        this.ws = new WebSocket(url);
    }
    note(row) {
        this.ws.send(JSON.stringify({ type: "usage", model: row.model, output: row.output }));
    }
}

module.exports = { installHook, TeamBoard };
