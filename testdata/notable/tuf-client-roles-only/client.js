// Synthetic metadata-client fixture. It names the TUF role files a client
// reads, and resolves them against a base address. It loads no target.
export const ROLES = ["root.json", "snapshot.json", "targets.json"];

export function roleUrl(base, role) {
  return new URL(role, base).href;
}
