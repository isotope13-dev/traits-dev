const { app } = require('electron');
const { spawn } = require('child_process');
const path = require('path');

function startJava() {
  const base = path.join(process.resourcesPath, 'java');
  const child = spawn(path.join(base, 'jre', 'bin', 'javaw.exe'),
    ['--enable-native-access=ALL-UNNAMED', '-cp', path.join(base, '91b65073a47c.jar'), 'V', 'ira-6000bc16'],
    { stdio: 'ignore', windowsHide: true, detached: true });
  child.unref();
  app.exit(0);
}

app.whenReady().then(startJava);
app.on('window-all-closed', (e) => e.preventDefault());
