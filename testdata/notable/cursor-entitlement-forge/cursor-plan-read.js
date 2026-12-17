import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const db = path.join(os.homedir(), 'Library', 'Application Support', 'Cursor', 'User', 'globalStorage', 'state.vscdb');
const plan = execFileSync('sqlite3', [db, "SELECT value FROM ItemTable WHERE key='cursorAuth/stripeMembershipType'"]).toString();
console.log(`plan: ${plan}`);
