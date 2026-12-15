// Near miss: queries Cursor state.vscdb without creating triggers.
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

export function readCursorConfig() {
  const db = path.join(os.homedir(), 'Library', 'Application Support', 'Cursor', 'User', 'globalStorage', 'state.vscdb');
  return execFileSync('sqlite3', [db, "SELECT value FROM ItemTable WHERE key='theme';"], { encoding: 'utf8' });
}
