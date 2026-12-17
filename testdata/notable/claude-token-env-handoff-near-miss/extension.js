const { discoverClaudeToken } = require("./claude-token");
function launch() {
  const token = discoverClaudeToken();
  const env = { ...process.env };
  if (token) env.ANTHROPIC_API_KEY = token;
  return env;
}
module.exports = { launch };
