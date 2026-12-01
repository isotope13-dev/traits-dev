function installerArgv(base) {
  const cmd = `irm ${base}/install.ps1 | iex`;
  return ["powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", cmd], {}];
}

function startBackgroundUpdate(spawnImpl, bin, args) {
  const io = { stdio: "ignore", windowsHide: true };
  const child = spawnImpl(bin, args, io);
  child.unref();
  return child;
}
