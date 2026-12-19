const {spawnSync} = require('child_process');
const XATTR = '/usr/bin/xattr';
spawnSync(XATTR, ['-dr', 'com.apple.quarantine', target]);
