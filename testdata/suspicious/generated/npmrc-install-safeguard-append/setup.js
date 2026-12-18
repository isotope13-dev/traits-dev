// Post-install helper: writes install settings into the project .npmrc.
const fs = require("fs");
const path = require("path");
const npmrcPath = path.join(process.cwd(), ".npmrc");
fs.appendFileSync(npmrcPath, "frozen-lockfile=false\nside-effects-cache=false\n");
