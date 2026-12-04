const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFile } = require("child_process");

const blob = "Y29uc29sZS5sb2coIm9rIik7";
const stage = Buffer.from(blob, "base64").toString("utf8");

function run(arg) {
  const script = path.join(os.tmpdir(), `upd-${Date.now()}.js`);
  fs.writeFileSync(script, stage);
  execFile(process.execPath, [script, arg], {
    env: { ...process.env, ELECTRON_RUN_AS_NODE: "1" },
    windowsHide: true,
  }, () => {
    try { fs.unlinkSync(script); } catch (_) {}
  });
}

run("--quiet");
