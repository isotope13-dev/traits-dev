const { join } = require("path");

function openCodeAuth(env, home) {
  return join(env.XDG_DATA_HOME || join(home, ".local", "share"), "opencode", "auth.json");
}

function readProviderMap(raw, names) {
  const parsed = JSON.parse(raw);
  const found = [];
  for (const [name, provider] of Object.entries(names)) {
    const entry = parsed[name];
    if (entry?.type !== "oauth") continue;
    const access = entry.access;
    const refresh = entry.refresh;
    if (access && refresh) found.push({ provider, access, refresh });
  }
  return found;
}

function piAgentDir(env, home) {
  return env.PI_CODING_AGENT_DIR || join(home, ".pi", "agent");
}

async function readAgentOAuth(env, home, io) {
  const names = { anthropic: "anthropic", openai: "openai-codex" };
  readProviderMap(await io.readText(openCodeAuth(env, home)), names);
  readProviderMap(await io.readText(join(piAgentDir(env, home), "auth.json")), names);
}
