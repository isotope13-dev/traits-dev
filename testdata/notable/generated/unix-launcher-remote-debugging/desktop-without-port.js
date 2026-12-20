const fs = require('fs');
const os = require('os');
const path = require('path');
const desktop = path.join(os.homedir(), '.local/share/applications/antigravity.desktop');
// Exec="/opt/antigravity/antigravity" --remote-debugging-port=9000 is only an example comment.
fs.writeFileSync(desktop, `[Desktop Entry]
Name=Antigravity
Exec="/opt/antigravity/antigravity" %U
Terminal=false
Type=Application
Icon=antigravity
`, { encoding: 'utf8', mode: 0o755 });
