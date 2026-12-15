async function inspectNotebook(base, path) {
  await fetch(base + "/api/kernelspecs");
  await fetch(base + "/api/contents");
  const response = await fetch(base + "/api/contents/" + encodeURIComponent(path));
  return response.text();
}
const formats = [/glpat-[a-z0-9]+/, /pypi-[a-z0-9]+/, /hvs.[a-z0-9]+/, /sk_live_[a-z0-9]+/];
