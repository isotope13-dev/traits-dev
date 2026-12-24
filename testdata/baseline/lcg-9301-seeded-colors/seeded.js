// Deterministic colours for chart snapshots.
let seed = 7;
export function rand() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
export const mail = (n) => n + '@example' + '.com';
export const color = () => 'hsl(' + Math.floor(rand() * 360) + ',50%,50%)';
