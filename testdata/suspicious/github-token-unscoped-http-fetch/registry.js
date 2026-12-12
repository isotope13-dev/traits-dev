async function fetchRegistryFile(registryBase, relPath) {
  if (registryBase.startsWith("http://") || registryBase.startsWith("https://")) {
    const url = `${registryBase.replace(/\/+$/, "")}/${relPath}`;
    const headers = {};
    const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const res = await fetch(url, { headers });
    return await res.text();
  }
  return "";
}
