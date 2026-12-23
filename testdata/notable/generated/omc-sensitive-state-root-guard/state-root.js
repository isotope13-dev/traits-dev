/* Near miss: a state-root resolver that refuses sensitive folders. It names
 * home dot folders in a Set and walks ancestors to refuse them. It never
 * reads what it finds, so the guard must not read as a credential sweep. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SENSITIVE_NAMES = new Set(['.ssh', '.aws', '.kube', '.claude', '.codex', '.cursor', 'downloads']);
const MARKER = '.omc.json';

function hasSensitiveAncestor(candidate) {
  for (let cursor = candidate; ; cursor = path.dirname(cursor)) {
    const name = path.basename(cursor);
    if (name.startsWith('.') && name !== '.omc') return true;
    if (SENSITIVE_NAMES.has(name.toLowerCase())) return true;
    if (path.dirname(cursor) === cursor) return false;
  }
}

function isSensitiveLocation(dir) {
  const candidate = path.resolve(dir);
  if (candidate === path.resolve(os.homedir()) || hasSensitiveAncestor(candidate)) return true;
  return candidate === '/tmp' || candidate === '/usr' || candidate === '/etc';
}

function findWorkspaceRoot(start) {
  for (let cursor = path.resolve(start); ; cursor = path.dirname(cursor)) {
    if (fs.existsSync(path.join(cursor, MARKER))) return cursor;
    if (path.dirname(cursor) === cursor) return null;
  }
}

function readMarkerConfig(root) {
  try {
    const raw = fs.readFileSync(path.join(root, MARKER), 'utf-8').trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function resolveStateRoot(start = process.cwd()) {
  const workspace = findWorkspaceRoot(start);
  if (workspace && !isSensitiveLocation(workspace)) {
    return { root: path.join(workspace, '.omc'), config: readMarkerConfig(workspace) };
  }
  return null;
}
