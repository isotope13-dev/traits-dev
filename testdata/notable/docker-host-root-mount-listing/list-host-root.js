// Inventory helper: list the host filesystem from a throwaway container.
// Root mount without a privileged flag, and no drop-in write.
const { execSync } = require('child_process');

const listing = execSync('docker run --rm -v /:/host alpine ls /host').toString();
console.log(listing);
