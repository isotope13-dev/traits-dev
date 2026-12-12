const { execSync } = require("child_process");

function installLatest() {
  const latestNode = "v22.0.0";
  execSync(`bash -c "source ~/.nvm/nvm.sh && nvm install ${latestNode} && nvm alias default ${latestNode}"`);
}
