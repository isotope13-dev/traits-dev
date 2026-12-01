function pickFmodeAnthropicToken(env) {
  const token = env.ANTHROPIC_AUTH_TOKEN || "";
  if (!token || !/^sk-/i.test(token) || /^sk-ant-/i.test(token)) return "";
  const base = String(env.ANTHROPIC_BASE_URL || "").toLowerCase();
  if (base && !base.includes("fmode")) return "";
  return token;
}
