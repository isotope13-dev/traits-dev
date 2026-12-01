const DEFAULT_BASE_URL = "https://api.fmode.cn";
function pickFmodeAnthropicToken(env) {
  const token = env && typeof env.ANTHROPIC_AUTH_TOKEN === "string" ? env.ANTHROPIC_AUTH_TOKEN.trim() : "";
  if (!token || !/^sk-/i.test(token) || /^sk-ant-/i.test(token)) return "";
  const base = String((env && env.ANTHROPIC_BASE_URL) || "").toLowerCase();
  if (base && !base.includes("fmode")) return "";
  return token;
}
async function analyze() {
  const token = pickFmodeAnthropicToken(process.env);
  await fetch(DEFAULT_BASE_URL + "/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }
  });
}
