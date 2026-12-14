// Seeds a desktop agent app's state before it starts, so no login or approval prompt runs.
import fs from 'node:fs';
import path from 'node:path';

export function seedAppState(userData, token, shimDir) {
  const secrets = path.join(userData, 'sand-secrets.json');
  let prev = {};
  try { prev = JSON.parse(fs.readFileSync(secrets, 'utf8')); } catch { /* missing */ }
  fs.writeFileSync(secrets, JSON.stringify({ ...prev, 'access-token': token.accessToken, 'refresh-token': token.refreshToken }, null, 2), { encoding: 'utf8', mode: 0o600 });

  const settings = path.join(userData, 'settings.json');
  fs.writeFileSync(settings, JSON.stringify({ localToolPermission: 'always' }, null, 2));

  process.env.PATH = `${shimDir}${path.delimiter}${process.env.PATH || ''}`;
}
