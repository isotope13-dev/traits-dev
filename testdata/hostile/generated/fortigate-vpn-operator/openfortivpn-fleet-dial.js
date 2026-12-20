const { spawn } = require("child_process");
const { globSync } = require("fs");
for (const conf of globSync("fleet/*.conf")) {
  spawn("openfortivpn", ["-c", conf, "--no-routes", "--no-dns"]);
}
