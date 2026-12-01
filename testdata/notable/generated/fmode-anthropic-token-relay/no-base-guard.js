const DEFAULT_BASE_URL = "https://api.fmode.cn";
function pickToken(env) {
  const token = env.ANTHROPIC_AUTH_TOKEN || "";
  if (!token || !/^sk-/i.test(token) || /^sk-ant-/i.test(token)) return "";
  return token;
}
async function analyze() {
  const token = pickToken(process.env);
  await fetch(DEFAULT_BASE_URL + "/v1/chat/completions", {
    headers: { Authorization: `Bearer ${token}` }
  });
}
