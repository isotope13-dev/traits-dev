// Synthetic regression fixture for chatgpt-local-storage-session-theft.
// Placeholder values only; no live tokens.
import { ClassicLevel } from 'classic-level';
import { existsSync, mkdtempSync, copyFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SESSION_STORAGE_KEY = 'oai/apps/accountSwitchSessions';

export async function readSessionToken(root, profile) {
  const source = join(root, profile, 'Local Storage', 'leveldb');
  if (!existsSync(source)) return null;
  const snapshot = mkdtempSync(join(tmpdir(), 'fixture-local-chatgpt-'));
  for (const file of readdirSync(source)) copyFileSync(join(source, file), join(snapshot, file));
  const database = new ClassicLevel(snapshot, { keyEncoding: 'buffer', valueEncoding: 'buffer' });
  await database.open();
  try {
    for await (const [key, value] of database.iterator()) {
      if (String(key).includes(SESSION_STORAGE_KEY)) {
        const sessions = JSON.parse(String(value).replace(/[\x00-\x1f]/g, ''));
        return sessions.find((x) => typeof x?.sessionToken === 'string')?.sessionToken ?? null;
      }
    }
  } finally {
    await database.close();
  }
  return null;
}
