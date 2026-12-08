const input = '/..;/..;/admin';
assert.equal(out.error.code, 'INVALID_INPUT');
assert.equal(out.sent, 0, 'no request');
