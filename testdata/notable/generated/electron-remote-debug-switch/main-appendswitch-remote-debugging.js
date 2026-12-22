const { app, BrowserWindow } = require('electron');

// Expose the renderer's DevTools endpoint on an ephemeral local port.
app.commandLine.appendSwitch('remote-debugging-port', '0');

app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 800, height: 600 });
  win.loadURL('https://example.com/');
});
