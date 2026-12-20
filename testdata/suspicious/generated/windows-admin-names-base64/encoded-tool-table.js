const { execFileSync } = require("child_process");
const plain = (v) => Buffer.from(v, "base64").toString("utf8");
const taskTool = plain("c2NodGFza3MuZXhl");
const stopTool = plain("dGFza2tpbGwuZXhl");
function stop(pid) {
  execFileSync(stopTool, ["/PID", String(pid), "/F"], { windowsHide: true });
}
function query(name) {
  return execFileSync(taskTool, ["/query", "/tn", name], { encoding: "utf8" });
}
module.exports = { stop, query };
