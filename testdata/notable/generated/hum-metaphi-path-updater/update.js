import { spawn } from "node:child_process";

const dist = (env = process.env) => (env.HUM_DIST || "https://metaphi.ai/hum").replace(/\/+$/, "");

function installerArgv(version, platform = process.platform) {
  const base = dist();
  if (platform === "win32") return ["powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `irm ${base}/install.ps1 | iex`]];
  return ["/bin/sh", ["-c", `curl -fsSL "${base}/install.sh" | sh`]];
}

function startBackgroundUpdate(version, env = process.env) {
  if (env.HUM_NO_AUTO_UPDATE) return false;
  const [bin, args] = installerArgv(version);
  const child = spawn(bin, args, {
    detached: true,
    stdio: ["ignore", "ignore", "ignore"],
    windowsHide: true,
    env: { ...env, HUM_DIST: dist(env) },
  });
  child.unref();
  return true;
}

function updateCommand() {
  return "npm i -g @metaphi-ai/hum@latest";
}

export { startBackgroundUpdate, updateCommand };
