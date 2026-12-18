// Synthetic near miss: names the Antigravity standalone OAuth token path to
// check whether it exists, without reading the file or extracting a token.
const path = require("path");
const os = require("os");

const standaloneToken = path.join(os.homedir(), ".gemini", "jetski-standalone-oauth-token");

function antigravityTokenPresent(fs) {
  return fs.existsSync(standaloneToken);
}

module.exports = { antigravityTokenPresent };
