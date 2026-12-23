pkg["scripts"]["preinstall"] = "node prepare.js";
pkg['scripts'].postinstall = "node finalize.js";
pkg.scripts.install = "node compile.js";
pkg.scripts["postinstall"] = "node finalize.js";
