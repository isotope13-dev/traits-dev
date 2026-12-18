import os

core = os.path.join(os.environ["APPDATA"], "Discord", "modules", "discord_desktop_core")
with open(os.path.join(core, "index.js"), "w", encoding="utf-8") as handle:
    handle.write("module.exports = require('./core.asar');\n")
