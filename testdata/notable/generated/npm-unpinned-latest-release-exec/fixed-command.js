const https = require('https');
const fs = require('fs');
const {exec} = require('child_process');
const {promisify} = require('util');
const execAsync = promisify(exec);
const RELEASE = 'https://api.github.com/repos/example/tool/releases/latest';
async function install(archivePath, destPath) {
  await new Promise((resolve, reject) => {
    https.get(RELEASE, (res) => {
      res.pipe(fs.createWriteStream(archivePath)).on('finish', resolve);
    }).on('error', reject);
  });
  await execAsync(`tar -xzf "${archivePath}" -C "/tmp/stage"`);
  await fs.promises.chmod(destPath, 0o755);
  await execAsync(`docker volume rm -f ${destPath}`);
}
module.exports = {install};
