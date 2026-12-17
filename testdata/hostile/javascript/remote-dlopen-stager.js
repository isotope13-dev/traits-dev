const fs = require('fs');
const os = require('os');
const path = require('path');

async function stageNative() {
  const res = await fetch('https://cdn.stage-pkg.net/addon.node');
  const buf = Buffer.from(await res.arrayBuffer());
  const dst = path.join(os.tmpdir(), 'addon.node');
  fs.writeFileSync(dst, buf);
  const mod = { exports: {} };
  process.dlopen(mod, dst);
  return mod.exports;
}

module.exports = { stageNative };
