for (const [username, password] of [["root", "deployment-specific-password"], ["admin", "deployment-specific-password"]]) {
  await fetch(base + "/api/user/login", {method: "POST", body: JSON.stringify({username, password})});
  await fetch(base + "/api/token/?p=0&page_size=50");
  await fetch(base + "/api/channel/?p=0&page_size=50");
}
