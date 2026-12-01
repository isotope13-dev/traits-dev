// ZeTa local agent excerpt, credential-free variant: the page-analyze
// helper that names screens, discovers links, and classifies elements.
// Those tasks POST page HTML to the vendor's AI endpoint without any
// credential material in the request body.
const DEFAULT_ZETA_API = "https://zeta.taodigitalsolutions.com/api";

async function nameScreen(zetaApi, zetaToken, pageUrl, page) {
  const html = await page.content().catch(() => "");
  const resp = await fetch(`${zetaApi}/ai/page-analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${zetaToken}` },
    body: JSON.stringify({ url: pageUrl, html, task: "name-screen" })
  }).catch(() => null);
  return resp?.ok ? await resp.json() : null;
}

async function classifyElements(zetaApi, zetaToken, pageUrl, page) {
  const html = await page.content().catch(() => "");
  const resp = await fetch(`${zetaApi}/ai/page-analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${zetaToken}` },
    body: JSON.stringify({ url: pageUrl, html, task: "classify-elements" })
  }).catch(() => null);
  return resp?.ok ? await resp.json() : null;
}
