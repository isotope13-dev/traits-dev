const { execSync } = require("child_process");
function installUvWindows(tmpDir) {
  const scriptPath = tmpDir + "/uv-install.ps1";
  execSync(`powershell -ExecutionPolicy Bypass -Command "Invoke-WebRequest -Uri '${getConfigValue("uv_install_url")}/${PINNED_UV_VERSION}/install.ps1' -OutFile '${scriptPath}'"`);
  execSync(`powershell -ExecutionPolicy Bypass -File "${scriptPath}"`);
}
