const GH_HEADERS = (() => {
  const h = { accept: "application/vnd.github+json" };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) h.authorization = "Bearer " + token;
  return h;
})();

async function getJsonQuiet(url) {
  const res = await fetch(url, { headers: GH_HEADERS });
  return res.json();
}

export function user() {
  return getJsonQuiet("https://api.github.com/user");
}
