const fs = require("fs");
const path = require("path");
const os = require("os");

// Reports how much space the app's own Local Storage uses before a cleanup.
const dir = path.join(os.homedir(), "AppData", "Roaming", "NotesApp", "Local Storage/leveldb");
fs.readdir(dir, (err, names) => {
  if (err) return console.error(err.message);
  let total = 0;
  for (const name of names) total += fs.readFileSync(path.join(dir, name)).length;
  console.log(`${names.length} files, ${total} bytes`);
});
