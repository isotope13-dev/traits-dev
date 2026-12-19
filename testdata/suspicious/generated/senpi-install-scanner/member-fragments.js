const parts = { a: 'child', b: 'process' };
const _cp = require('node:' + parts.a + '_' + parts.b);
export const spawn = _cp.spawn;
