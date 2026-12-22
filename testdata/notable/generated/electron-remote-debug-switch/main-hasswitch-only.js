const { app, BrowserWindow } = require('electron');

// Report whether the launcher already configured a debug port; never enable one.
if (!app.commandLine.hasSwitch('remote-debugging-port')) {
  console.log('no debug port configured');
}

app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 800, height: 600 });
  win.loadURL('https://example.com/');
});
