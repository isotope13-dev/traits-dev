const fs = require("fs");
const path = require("path");
// Saves a user's own session export to a local file. Nothing leaves the machine.
function saveAppState(appState, dir) {
  const file = path.join(dir, "appstate.json");
  fs.writeFileSync(file, JSON.stringify(appState, null, 2));
  return file;
}
module.exports = { saveAppState };
