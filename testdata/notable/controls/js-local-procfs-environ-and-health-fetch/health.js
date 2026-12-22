// Control fixture: local daemon supervisor fetches loopback /api/health and falls
// back to reading a sibling process's /proc/<pid>/environ via node:fs readFile.
import { readFile } from 'node:fs/promises';

export async function fetchHealth(url, signal) {
  return (await fetch(url, { signal })).json();
}

export async function readSiblingEnv(pid) {
  return readFile(`/proc/${pid}/environ`, 'utf8');
}
