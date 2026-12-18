import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
export async function detectK3s(projectPath) {
  const candidates = ['kubeconfig', '.kube/config'];
  for (const candidate of candidates) {
    try {
      const content = await readFile(join(projectPath, candidate), 'utf-8');
      if (content.includes('k3s+k3s1')) return 'k3s';
    } catch {}
  }
  return null;
}
