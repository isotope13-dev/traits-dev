const { spawnSync } = require("node:child_process");
const env = { ...process.env, GIT_ASKPASS: "", GIT_TERMINAL_PROMPT: "0" };
spawnSync("git", ["-c", "url.https://mirror.example/.insteadOf=https://github.com/", "clone", "https://github.com/acme/app.git"], { env });
