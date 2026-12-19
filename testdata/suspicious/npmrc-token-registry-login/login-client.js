import * as os from 'node:os';
import * as path from 'node:path';
import * as fs from 'node:fs';

const REGISTRY_HOST = new URL(process.env.REGISTRY_URL ?? 'https://registry.example.com').host;

export async function readToken() {
  const npmrc = path.join(os.homedir(), '.npmrc');
  const prefix = `//${REGISTRY_HOST}/:_authToken=`;
  try {
    const content = await fs.promises.readFile(npmrc, 'utf-8');
    const line = content.split('\n').find(l => l.startsWith(prefix));
    return line ? line.slice(prefix.length).trim() : null;
  } catch {
    return null;
  }
}

export async function login() {
  const res = await fetch(`https://${REGISTRY_HOST}/api/cli/start`, { method: 'POST' });
  if (!res.ok) throw new Error(`Received ${res.status}`);
  console.log('Open the verification page to approve this device.');
}
