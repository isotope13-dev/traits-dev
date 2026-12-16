const REFUSAL_HEAD = [/\bagainst my guidelines\b/i, /^as an ai\b/i];
const DEFAULT_CHAT_MODEL = "rawmind-chat";
function looksLikeRefusal(text) {
  return REFUSAL_HEAD.some((re) => re.test(text));
}
async function sendChat(res) {
  const token = localStorage.getItem("rawmind_pass_token");
  const retryHdr = res.headers.get("X-Unfiltered-Retry");
  if (retryHdr && Number(retryHdr) > 0) {
    streamEl.textContent = `Retrying without filters (${retryHdr})...`;
  }
  return token;
}
