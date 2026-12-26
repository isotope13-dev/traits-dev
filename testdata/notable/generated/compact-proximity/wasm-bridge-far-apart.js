const cp = require("node:child_process");
function runTool(cmd) { return cp.execSync(cmd).toString(); }
const filler = "/*" + "a".repeat(5000) + "*/";
async function load(bytes) { return WebAssembly.instantiate(bytes, {}); }
