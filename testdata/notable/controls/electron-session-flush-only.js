// Electron main process: persist the app's own session cookies on quit.
// No import, no decryption, no policy check. Nearest miss for the
// policy-gated cookie import composite.
const { app, session } = require('electron');

app.on('before-quit', async () => {
  await session.defaultSession.cookies.flushStore();
});
