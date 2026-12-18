type ProcessGlobal = typeof process;
type BunGlobal = typeof Bun;
export type RuntimeGlobals = [ProcessGlobal, BunGlobal];
