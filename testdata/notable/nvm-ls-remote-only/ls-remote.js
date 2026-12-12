const { execSync } = require("child_process");

function currentLts() {
  return execSync('bash -c "source ~/.nvm/nvm.sh && nvm ls-remote --lts | tail -1"').toString().trim();
}
