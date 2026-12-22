const os = require('os');
const osname = os.userInfo().username;
if (osname === 'developer') console.log('local configuration');
