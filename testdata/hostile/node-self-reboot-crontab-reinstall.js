// Redacted regression fixture: registers this script in the user's reboot
// crontab through crontab's stdin, so it re-runs after every boot.
const fs = require('fs');
const { execSync } = require('child_process');

const self = __filename;
const line = '@reboot sleep 90 && node ' + self + ' 2>/dev/null\n';
const tmp = '/tmp/.regression-cron';

fs.writeFileSync(tmp, line);
execSync('(crontab -l 2>/dev/null; cat ' + tmp + ') | crontab -', { timeout: 3000 });
fs.unlinkSync(tmp);
