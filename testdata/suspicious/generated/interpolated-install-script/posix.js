const { execSync } = require("child_process");
function installUvPosix(tmpDir) {
  const scriptPath = tmpDir + "/uv-install.sh";
  execSync(`curl -LsSf "${getConfigValue("uv_install_url")}/${PINNED_UV_VERSION}/install.sh" -o "${scriptPath}"`);
  execSync(`sh "${scriptPath}"`);
}
