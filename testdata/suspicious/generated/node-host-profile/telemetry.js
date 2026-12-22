const profile = { operatingSystem: os.platform(), ipAddress: address, username: os.userInfo().username };
const ipAddress = address;
fetch('/diagnostics',{'body':JSON['stringify'](profile)});
fetch('/diagnostics',{'body':JSON['stringify'](profile)});
