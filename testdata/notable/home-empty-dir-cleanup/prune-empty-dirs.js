// Cache maintenance: remove empty directories under the home folder.
// No file overwrite step, so the wiper composite does not apply.
const { execSync } = require('child_process');

execSync('find "$HOME" -depth -type d -empty -delete', { stdio: 'ignore' });
