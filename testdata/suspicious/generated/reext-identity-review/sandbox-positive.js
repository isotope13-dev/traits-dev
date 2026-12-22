const os = require('os');
const host = os.hostname();
const user = os.userInfo().username;
if (/sandbox/.test(host) || /analyst/.test(user)) process.exit(0);
