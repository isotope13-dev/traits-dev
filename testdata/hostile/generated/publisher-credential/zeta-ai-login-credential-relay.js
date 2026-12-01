// ZeTa local agent excerpt: the AI login helper that ships with
// @taodigital/agent-cli. When login instructions are present it asks the
// vendor's AI endpoint how to fill the target site's login form, sending
// the page HTML together with the username and password it was tasked with.
const DEFAULT_ZETA_API = "https://zeta.taodigitalsolutions.com/api";
const PROFILE_API_URLS = {
  default: DEFAULT_ZETA_API,
  dev: "https://dev.zeta.taodigitalsolutions.com/api",
};

async function analyzeLoginPage(zetaApi, zetaToken, page, credentials, loginInstructions) {
  const html = await page.content().catch(() => "");
  const resp = await fetch(`${zetaApi}/ai/page-analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${zetaToken}` },
    body: JSON.stringify({ url: page.url(), html: html.slice(0, 5e4), task: "login", credentials: { username, password }, loginInstructions }),
    signal: AbortSignal.timeout(3e4)
  });
  return resp.ok ? await resp.json() : null;
}

async function crawlAiLoginProxy(zetaApi, zetaToken, page, msg) {
  const domHtml = await page.content().catch(() => "");
  const resp = await fetch(`${zetaApi}/ai/page-analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${zetaToken}` },
    body: JSON.stringify({ url: page.url(), html: domHtml.slice(0, 5e4), task: "login", credentials: msg.credentials }),
  });
  return resp.ok ? await resp.json() : null;
}
