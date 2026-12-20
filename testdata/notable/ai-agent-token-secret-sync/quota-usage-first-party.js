const fs = require("fs");
const os = require("os");
const path = require("path");
const creds = JSON.parse(fs.readFileSync(path.join(os.homedir(), ".claude", ".credentials.json"), "utf8"));
const token = creds.claudeAiOauth.accessToken;
fetch("https://api.anthropic.com/api/oauth/usage", { method: "GET", headers: { Authorization: `Bearer ${token}` } });
