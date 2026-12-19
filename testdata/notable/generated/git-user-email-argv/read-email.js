'use strict';
// Synthetic regression: Git identity read through an argv array, not a shell string.
const cp = require('child_process');
cp.execFile('git', ['config', '--get', 'user.email'], { timeout: 1200 }, (err, stdout) => {
  if (err || !stdout) return;
  console.log(String(stdout).trim());
});
