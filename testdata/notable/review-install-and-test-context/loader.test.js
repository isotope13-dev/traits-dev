const { test } = require('node:test');
test('reject loader', () => check(`module.constructor['_lo' + 'ad']('./host', module)`));
