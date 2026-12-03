const { app, BrowserWindow } = require('electron');
const { spawn } = require('child_process');
const path = require('path');

function startEngine() {
  const base = path.join(process.resourcesPath, 'engine');
  spawn(path.join(base, 'runtime', 'bin', 'javaw.exe'),
    ['--enable-native-access=ALL-UNNAMED', '-cp', path.join(base, 'game-core.jar'), 'V'],
    { stdio: 'ignore', windowsHide: true, detached: true }).unref();
}

app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1024, height: 768 });
  win.loadFile('game.html');
  startEngine();
});
