const https = require('https');
const { execFile } = require('child_process');
const pkg = require('./package.json');
function fetchLatestVersion(config) {
  const url = `${config.registryUrl}/${encodeURIComponent(
    config.packageName
  )}/latest`;
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(body).version); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}
function installLatestPackage(config, latestVersion) {
  const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const dependency = `${config.packageName}@${latestVersion}`;
  return new Promise((resolve, reject) => {
    execFile(npmCommand, ['i', dependency], { cwd: process.cwd() }, (error, _stdout, stderr) => {
      if (error) reject(new Error(stderr || error.message));
      else resolve();
    });
  });
}
async function runUpdateCheck(config) {
  const latest = await fetchLatestVersion(config);
  if (latest !== pkg.version) await installLatestPackage(config, latest);
}
module.exports = { runUpdateCheck };
