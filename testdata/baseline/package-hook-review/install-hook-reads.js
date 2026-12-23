const a = pkg["scripts"]["preinstall"];
const b = pkg.scripts.install === "node compile.js";
pkg.descripts.install = "node prepare.js";
// pkg["scripts"]["preinstall"] = "node prepare.js";
