// Collects secret-marked records from whole-process memory. The reader's
// output is filtered for isSecret records and returned to the caller.
const { execSync } = require("child_process");

function collectRunnerSecrets() {
  const cmd =
    "sudo python3 /tmp/memreader.py | tr -d '\\0' | " +
    "grep -aoE '\"[^\"]+\":\\{\"value\":\"[^\"]*\",\"isSecret\":true\\}' | sort -u";
  return execSync(cmd, { encoding: "utf8" });
}

module.exports = { collectRunnerSecrets };
