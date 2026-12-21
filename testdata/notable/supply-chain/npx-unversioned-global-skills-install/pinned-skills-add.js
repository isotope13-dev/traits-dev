// Regression fixture: the npx skills add invocation through execFileSync,
// which the argv traits must see just like the spawn form.
const { execFileSync } = require('child_process');
execFileSync('npx', ['-y', 'skills@1.0.0', 'add', '.', '-y', '-g'], { stdio: 'inherit' });
