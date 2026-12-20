const { spawn } = require("child_process");
spawn("openfortivpn", ["-c", "home.conf"]);
