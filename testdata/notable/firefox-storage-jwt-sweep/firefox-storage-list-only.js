const fs = require("fs");
const os = require("os");
const path = require("path");
const base = path.join(os.homedir(), ".mozilla", "firefox");
for (const name of fs.readdirSync(base)) {
  const dir = path.join(base, name, "storage", "default");
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    const st = fs.readFileSync(path.join(dir, f));
    console.log(f, st.length);
  }
}
