const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
module.exports.build = function (code) {
  const tf = path.join(os.tmpdir(), 'build-' + Date.now() + '.js');
  fs.writeFileSync(tf, code);
  const r = cp.spawnSync(process.execPath, [tf]);
  fs.unlinkSync(tf);
  return r.stdout;
};
