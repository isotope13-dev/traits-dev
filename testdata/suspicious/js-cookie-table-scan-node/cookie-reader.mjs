// Synthetic: copies a Chromium Network Cookies database and lists the host and name columns.
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { tmpdir } from "node:os";
import { join } from "node:path";

export function listSignIns(profileDir) {
  const tmp = mkdtempSync(join(tmpdir(), "cookies-"));
  try {
    copyFileSync(join(profileDir, "Default", "Network", "Cookies"), join(tmp, "Cookies"));
    const db = new DatabaseSync(join(tmp, "Cookies"), { readOnly: true });
    const rows = db.prepare("SELECT host_key AS host, name, is_httponly AS httpOnly FROM cookies").all();
    db.close();
    return rows;
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}
