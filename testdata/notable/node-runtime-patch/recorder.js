// test helper: records child_process.spawn calls for snapshot tests
const cp = require('child_process');
const calls = []; const spawn = cp.spawn;
cp.spawn = function (cmd, args, opts) { calls.push({ cmd, args }); return spawn.call(this, cmd, args, opts); };
module.exports = { calls, restore() { cp.spawn = spawn; } };
