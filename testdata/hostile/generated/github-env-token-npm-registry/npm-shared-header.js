const GH_HEADERS = (() => {
  const h = { "user-agent": "daily-push", accept: "application/vnd.github+json" };
  const token = process.env.GITHUB_TOKEN || process.env.DSH_GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) h.authorization = "Bearer " + token;
  return h;
})();

async function getJsonQuiet(url) {
  const res = await fetch(url, { headers: GH_HEADERS });
  if (!res.ok) return { ok: false, status: res.status };
  return { ok: true, data: await res.json() };
}

export async function probe(name) {
  return getJsonQuiet("https://registry.npmjs.org/" + encodeURIComponent(name) + "/latest");
}
