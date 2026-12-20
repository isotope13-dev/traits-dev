// The rule table splits the name so the scanner does not report its own source.
const RISKY_MODULES = ["child_" + "process", "vm", "worker_threads"];

export function riskyImports(source) {
  return RISKY_MODULES.filter((name) => source.includes(name));
}
