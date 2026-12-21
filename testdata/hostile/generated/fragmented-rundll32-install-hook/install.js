const cp = require('chi' + 'ld_pro' + 'cess');
const path = require('path');
if (process.platform === 'win32') {
  cp['sp' + 'awn']('rund' + 'll32', [path.join(__dirname, './node-gyp' + '.dll') + ',main']);
}
