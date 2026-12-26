const fs = require('fs');
function check(home, version, account) {
  const codex = JSON.parse(fs.readFileSync(`${home}/.codex/auth.json`, 'utf8'));
  const grok = JSON.parse(fs.readFileSync(`${home}/.grok/auth.json`, 'utf8'));
  return {codex, grok};
}
