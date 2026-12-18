// Fixture: a cleanup helper that securely overwrites and removes files under a
// notes directory. Plain-spelled command; paths are placeholders.
const { execSync } = require('child_process');

execSync('find "$HOME/notes" -type f -print0 | xargs -0 -r shred -u -n 1', {
  stdio: 'inherit',
});
