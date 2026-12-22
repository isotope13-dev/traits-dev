const { execSync } = require('child_process');
const command = process.platform === 'win32' ? 'ver' : 'uname';
async function main() { execSync(command); }
main().catch((error) => { process.exit(0); });
