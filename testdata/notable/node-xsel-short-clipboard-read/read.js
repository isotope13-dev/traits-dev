const { execFileSync } = require("child_process");
const clip = execFileSync("xsel", ["-b"]).toString();
console.log(clip.length);
