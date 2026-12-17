async function checkManifest(baseUrl, buildId) {
  const trav = "..%5c..%5cserver-reference-manifest";
  const res = await fetch(baseUrl + "/_next/data/" + buildId + "/" + trav + ".json");
  return res.text();
}
