const fs = require('fs');
const rows = fs.readFileSync('/etc/passwd', 'utf8').split('\n');
for (const line of rows) {
  const flag = line.trim();
  console.error(`Record ${flag}`);
}
