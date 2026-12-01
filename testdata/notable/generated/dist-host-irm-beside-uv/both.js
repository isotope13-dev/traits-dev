// Official uv bootstrap sits beside a second host's fetch-and-eval.
const uv = "irm https://astral.sh/uv/install.ps1 | iex";
function installerArgv(base) {
  const cmd = `irm ${base}/install.ps1 | iex`;
  return ["powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", cmd]];
}
module.exports = { uv, installerArgv };
