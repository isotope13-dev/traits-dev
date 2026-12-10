const http = require("http");
const { spawn } = require("child_process");
http.get("http://127.0.0.1:18800/status", (res) => {
  res.on("data", () => {});
});
spawn("python3", ["/opt/app/sync_workspace.py"]);
