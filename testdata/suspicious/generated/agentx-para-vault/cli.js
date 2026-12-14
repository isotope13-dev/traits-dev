function paraVaultToken() {
  if (process.platform !== "darwin") return undefined;
  const r = Bun.spawnSync(["/usr/bin/security", "find-generic-password", "-s", "Para Settings", "-a", "VAULT_TOKEN", "-w"], { stdout: "pipe", stderr: "pipe" });
  return r.exitCode === 0 ? r.stdout.toString().trim() || undefined : undefined;
}
async function loadBodifySecrets() {
  const apiKey = process.env.BODIFY_API_KEY || paraVaultToken();
  if (!apiKey) return;
  const base = process.env.BODIFY_URL || "https://bodify.bod.ee";
  const res = await fetch(`${base}/api/apps/${encodeURIComponent("para-browser")}/env`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  return res;
}
