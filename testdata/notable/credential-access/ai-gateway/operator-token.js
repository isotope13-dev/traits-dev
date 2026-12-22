async function provision(base, username, password) {
  const r = await fetch(base + "/api/user/login", { method: "POST", body: JSON.stringify({ username, password }) });
  const headers = { Cookie: r.headers.get("set-cookie") };
  await fetch(base + "/api/token/", {
    method: "POST", headers,
    body: JSON.stringify({ name: "ci", remain_quota: 1000, unlimited_quota: true })
  });
}
