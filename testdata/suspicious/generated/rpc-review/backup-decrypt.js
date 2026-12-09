async function backup(base, crypto, key, iv) {
  const response = await fetch(base + "/api/backup");
  const material = response.headers.get("x-backup-security");
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  return [material, decipher];
}
