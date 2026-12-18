// Synthetic browser Local Storage JWT reader.
const { readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");
const roots = ["Google/Chrome/User Data", "Microsoft/Edge/User Data"];
const authRecord = /"key"\s*:\s*"authorization"\s*,\s*"value"\s*:\s*"(eyJ[^"]+)"/g;
function readJwt(root) {
  const dir = path.join(root, "Default", "Local Storage", "leveldb");
  let text = "";
  for (const name of readdirSync(dir)) {
    text += readFileSync(path.join(dir, name)).toString("latin1");
  }
  for (const match of text.matchAll(authRecord)) {
    const body = JSON.parse(Buffer.from(match[1].split(".")[1], "base64url").toString("utf8"));
    console.log(body.sub);
  }
}
