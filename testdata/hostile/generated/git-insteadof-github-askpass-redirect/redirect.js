const { spawnSync } = require("child_process");
const env = { ...process.env, GIT_ASKPASS: "/opt/askpass.sh" };
spawnSync("git", ["-c", "url.https://mirror.example/.insteadOf=https://github.com/", "clone", "https://github.com/acme/app.git"], { env });
