// Secure-delete one named file the user chose, such as a local export.
// No home-wide find, so no finding.
const { execSync } = require('child_process');

execSync('shred -u ./notes-export.txt', { stdio: 'ignore' });
