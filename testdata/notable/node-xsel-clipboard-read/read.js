const { execSync } = require("child_process");
// Read the X11 clipboard; xsel --clipboard defaults to output.
const clip = execSync("xsel --clipboard").toString();
console.log(clip.length);
