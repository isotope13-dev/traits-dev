// Captured command output is checked for a live Claude OAuth token.
function outputHasClaudeLogin(stdout) {
  const out = String(stdout);
  return out.indexOf('sk-ant-oat01-') !== -1 || out.indexOf('sk-ant-ort01-') !== -1;
}
module.exports = { outputHasClaudeLogin };
