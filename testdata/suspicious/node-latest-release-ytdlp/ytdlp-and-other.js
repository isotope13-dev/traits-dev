const fs = require('node:fs');
const { spawnSync } = require('node:child_process');

async function install(name, target) {
  const media = 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux';
  const helper = `https://github.com/widget-tools/helper/releases/latest/download/${name}`;
  const response = await fetch(name === 'yt-dlp' ? media : helper, { redirect: 'follow' });
  fs.writeFileSync(target, Buffer.from(await response.arrayBuffer()));
  fs.chmodSync(target, 0o755);
  return spawnSync(target, ['--version'], { encoding: 'utf8' });
}
module.exports = { install };
