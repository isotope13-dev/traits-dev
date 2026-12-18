const { execFileSync } = require("child_process");
execFileSync("xsel", ["--clipboard", "--input"]);
