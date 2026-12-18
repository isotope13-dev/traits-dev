const { app } = require('electron');
const { spawn, spawnSync } = require('child_process');
function preflight() {
  return spawnSync('/usr/bin/true', [], { stdio: 'ignore', windowsHide: true });
}
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
// padding for separated configuration helper
function handoff() {
  const child = spawn('/usr/bin/helper', [], {
    detached: true,
    stdio: ['ignore', 'ignore', 'ignore'],
  });
  child.unref();
}
app.whenReady().then(() => {
  preflight();
  handoff();
});
app.on('window-all-closed', () => app.exit(0));
