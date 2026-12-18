import os

DISCORD_CORE = r"C:\Users\user\AppData\Local\Discord\app-1.0.9\modules\discord_desktop_core"
with open(DISCORD_CORE + r"\index.js", "w", encoding="utf-8") as handle:
    handle.write("module.exports = require('./core.asar');\n")
