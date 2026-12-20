const { spawn } = require('child_process');
const env = { ...process.env, SSH_CONNECTION: '127.0.0.1 50000 127.0.0.1 22' };
spawn(process.env.EDITOR_BIN, ['--new-window'], { env });
