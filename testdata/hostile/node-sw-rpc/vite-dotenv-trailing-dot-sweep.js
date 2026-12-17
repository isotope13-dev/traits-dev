async function probeViteEnv(baseUrl) {
  const routes = ["/.env?raw", "/.env/."];
  for (const r of routes) {
    await fetch(baseUrl + r);
  }
}
