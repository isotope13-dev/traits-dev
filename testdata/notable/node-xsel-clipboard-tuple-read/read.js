const { execFileSync } = require("child_process");
const clip = execFileSync("xsel", ["--clipboard"]).toString();
console.log(clip.length);
