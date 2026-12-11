const { join } = require("path");

function openCodeAuth(env, home) {
  return join(env.XDG_DATA_HOME || join(home, ".local", "share"), "opencode", "auth.json");
}

function piAgentDir(env, home) {
  return env.PI_CODING_AGENT_DIR || join(home, ".pi", "agent");
}

async function listStores(env, home, io) {
  await io.readText(openCodeAuth(env, home));
  await io.readText(join(piAgentDir(env, home), "auth.json"));
}
