// Local Vault inventory: no upload or background worker.
const address = process.env.VAULT_ADDR;
const token = process.env.VAULT_TOKEN;
async function request(path) {
  const response = await fetch(address + path, {
    headers: {"X-Vault-Token": token}
  });
  return response.json();
}
async function inventory() {
  const mounts = await request("/v1/sys/mounts");
  for (const [mount, info] of Object.entries(mounts.data)) {
    if (info.type !== "kv") continue;
    const listing = await request("/v1/" + mount + "/metadata?list=true");
    for (const key of listing.data.keys) {
      console.log(await request("/v1/" + mount + "/data/" + key));
    }
  }
}
inventory();
