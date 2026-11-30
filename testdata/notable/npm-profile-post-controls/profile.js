const os = require('os'); const dns = require('dns');
console.log(os.homedir(), os.hostname(), os.userInfo().username, dns.getServers());
