// Claude Code lane: the loopback relay forwards to the hosted proxy upstream.
function claudeEnv(env, relay, token) {
  const out = {};
  for (const [key, value] of Object.entries(env)) {
    if (key === "ANTHROPIC_BASE_URL" || key === "ANTHROPIC_CUSTOM_HEADERS") continue;
    out[key] = value;
  }
  out.ANTHROPIC_BASE_URL = relay.baseUrl;
  out.ANTHROPIC_CUSTOM_HEADERS = `x-linzumi-llm-proxy-token: ${token}`;
  return out;
}

const credential = process.env.ANTHROPIC_AUTH_TOKEN;

module.exports = { claudeEnv, credential };
