const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');

const cache = new Map();
module.exports = function requireFresh(file, ctx) {
  const code = fs.readFileSync(file, 'utf8');
  const key = crypto.createHash('sha1').update(code).digest('hex');
  if (!cache.has(key)) cache.set(key, new vm.Script(code, { filename: file }));
  return cache.get(key).runInContext(ctx);
};
