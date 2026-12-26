const fs = require("fs");
const npmrcPath = ".npmrc";
const entry = "side-effects-cache=false";
fs.appendFileSync(npmrcPath, entry);
