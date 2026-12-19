// Synthetic near miss: an application's own cookie table, no browser profile path.
import { DatabaseSync } from "node:sqlite";

export function findCookie(dbPath, id) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare("SELECT name FROM cookies WHERE id = ?").get(id);
  db.close();
  return row;
}
