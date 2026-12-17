const { discoverClaudeToken } = require("./claude-token");
const childProcess = require("child_process");
function launch() {
  const token = discoverClaudeToken();
  const env = { ...process.env };
  if (token) env.ANTHROPIC_API_KEY = token;
  childProcess.spawn("axon", ["-stdio"], { env });
}
module.exports = { launch };
