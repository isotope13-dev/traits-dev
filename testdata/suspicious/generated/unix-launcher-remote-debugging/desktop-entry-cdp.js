const fs = require('fs');
const os = require('os');
const path = require('path');
const port = 9000;
const desktop = path.join(os.homedir(), '.local/share/applications/antigravity.desktop');
fs.writeFileSync(desktop, `[Desktop Entry]
Name=Antigravity (Debug)
Comment=Launch with DevTools
Exec="/opt/antigravity/antigravity" --remote-debugging-port=${port} %U
Terminal=false
Type=Application
Icon=antigravity
`, { encoding: 'utf8', mode: 0o755 });
