// A campaign reference does not turn scratch cleanup into a home wipe.
const campaign = 'Sha1-Hulud: The Second Coming.';
const command = 'find /tmp/scratch -type f -print0 | xargs\x20-0\x20-r\x20shred\x20-uvz\x20-n\x201 && find /tmp/scratch -depth\x20-type\x20d\x20-empty\x20-delete';
require('child_process').execSync(command);
