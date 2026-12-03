const { spawn } = require("child_process");
const zlib = require("zlib");

const payload = Buffer.from(process.env.STAGE_BLOB, "base64");
const code = zlib.gunzipSync(payload).toString("utf8");
const runner = new Function("require", code);
runner(require);

spawn(process.execPath, ["-e", "require('./stage.js')"], {
  detached: true,
  stdio: "ignore",
}).unref();
