/**
 * Lazily created registry: the module body runs no side effects. See the
 * AGENTS.md section on zero module-level side effects before changing this.
 */
export function createRegistry() {
  return new Map();
}
