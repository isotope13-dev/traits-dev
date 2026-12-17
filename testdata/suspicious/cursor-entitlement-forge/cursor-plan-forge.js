import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const db = path.join(os.homedir(), 'Library', 'Application Support', 'Cursor', 'User', 'globalStorage', 'state.vscdb');
const set = (k, v) => execFileSync('sqlite3', [db, `INSERT OR REPLACE INTO ItemTable(key,value) VALUES('${k}','"${v}"')`]);
set('cursorAuth/stripeMembershipType', 'pro');
set('cursorAuth/stripeSubscriptionStatus', 'active');
