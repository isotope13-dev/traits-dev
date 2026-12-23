const { execSync } = require("child_process");
function installUvPosix(tmpDir) {
  const scriptPath = tmpDir + "/uv-install.sh";
  execSync(`curl -LsSf "https://astral.sh/uv/0.9.5/install.sh" -o "${scriptPath}"`);
  execSync(`sh "${scriptPath}"`);
}
