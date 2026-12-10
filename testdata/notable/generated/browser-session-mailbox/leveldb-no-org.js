const { readdirSync, readFileSync } = require("fs");
const { join } = require("path");
function leveldbText(root, profile) {
  const dir = join(root, profile, "Local Storage/leveldb");
  let text = "";
  for (const f of readdirSync(dir)) text += readFileSync(join(dir, f)).toString("latin1");
  return text;
}
const auth = /"key":"authorization","value":"(eyJ[^"]+)"/;
