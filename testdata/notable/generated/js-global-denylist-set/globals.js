// Globals that the harness must not copy into its sandbox.
const denyList = new Set(['GLOBAL', 'root', 'global', 'Buffer', 'ArrayBuffer', 'Uint8Array'])

export function collectGlobals(source) {
  const names = Object.getOwnPropertyNames(source)
  return names.filter((name) => !denyList.has(name))
}
