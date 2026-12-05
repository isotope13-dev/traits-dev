const fs = require("fs"); const path = require("path");
const names = ["post-checkout", "post-merge"];
function inspect(gitDir) { return fs.readdirSync(path.join(gitDir, "hooks")); }
fs.writeFileSync("index.json", JSON.stringify(names));
