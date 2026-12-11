const schema = "CREATE TABLE kv_tmp (key TEXT, value BLOB)";
const row = "INSERT INTO kv_tmp (key, value) VALUES (?, ?)";
const payload = new Uint8Array(4);
await this.ctx.storage.sql.exec("ALTER TABLE kv_tmp RENAME TO _cf_KV");
await this.ctx.storage.kv.get("k");
