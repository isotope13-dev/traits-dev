const { execSync } = require("child_process");

// Decodes an embedded blob to a file, then runs that file by path.
execSync("echo aGk= | base64 -d > /tmp/run.sh && bash /tmp/run.sh");
