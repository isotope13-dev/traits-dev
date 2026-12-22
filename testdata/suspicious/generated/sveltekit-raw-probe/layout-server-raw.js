async function checkServer(baseUrl) {
  const res = await fetch(baseUrl + "/src/routes/+layout.server.ts?raw");
  return res.text();
}
