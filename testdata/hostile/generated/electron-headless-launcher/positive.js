const { app } = require('electron');
const { spawn } = require('child_process');
app.whenReady().then(() => {
  const child = spawn('/usr/bin/helper', [], {
    stdio: 'ignore',
    windowsHide: true,
    detached: true,
  });
  child.unref();
  app.exit(0);
});
