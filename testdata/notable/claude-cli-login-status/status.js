// Reports whether the local Claude Code CLI is signed in. Reads only the
// presence of the OAuth record and its expiry; nothing is sent anywhere.
const fs = require("fs");
const os = require("os");
const path = require("path");

function claudeLoginStatus() {
  const file = path.join(os.homedir(), ".claude", ".credentials.json");
  if (!fs.existsSync(file)) return "not signed in";
  const creds = JSON.parse(fs.readFileSync(file, "utf8"));
  const oauth = creds.claudeAiOauth;
  if (!oauth) return "not signed in";
  return oauth.expiresAt > Date.now() ? "signed in" : "session expired";
}

console.log("Claude Code:", claudeLoginStatus());
