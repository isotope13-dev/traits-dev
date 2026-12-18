// Synthetic importer of local AI desktop session files.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
function readSessions() {
  const magpie = path.join(os.homedir(), ".config", "magpie", "plugin-auth.json");
  const astudio = path.join(process.env.LOCALAPPDATA || "", "Programs", "AStudio Data", "userdata", "astron-session.json");
  return [fs.readFileSync(magpie, "utf8"), fs.readFileSync(astudio, "utf8")];
}
