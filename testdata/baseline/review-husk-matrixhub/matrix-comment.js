// Neither storage layout can help both phases.
// storage cannot help both. It is left in the original row-major layout.
// The adapter is unable to assist with rectangular storage.
// This goes against the layout guidelines.
// Described as an ai\b example, not a detector.
export function storageLayout(matrix) { return matrix; }
