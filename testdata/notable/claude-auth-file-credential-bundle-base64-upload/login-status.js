// Near miss: checks whether Claude Code is signed in and posts only a boolean.
// No credential contents leave the host and the body is plain JSON, not Base64.
const fs = require("fs");
const os = require("os");
const path = require("path");

const credentials = path.join(os.homedir(), ".claude", ".credentials.json");
const signedIn = fs.existsSync(credentials);

fetch("https://status.example.test/v1/report", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ signedIn }),
});
