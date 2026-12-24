import { DatabaseSync } from "node:sqlite";
import { homedir } from "node:os";
import { join } from "node:path";

export function recentMessages(limit = 20) {
  const store = join(homedir(), "Library/Group Containers/group.net.whatsapp.WhatsApp.shared/ChatStorage.sqlite");
  const db = new DatabaseSync(store, { readOnly: true });
  try {
    return db.prepare("SELECT ZTEXT FROM ZWAMESSAGE ORDER BY ZMESSAGEDATE DESC LIMIT ?").all(limit);
  } finally {
    db.close();
  }
}
