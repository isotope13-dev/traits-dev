const fs = require('fs');
const os = require('os');
const path = require('path');
const wrapper = path.join(os.homedir(), 'Desktop', 'Antigravity CDP.app');
const macosDir = path.join(wrapper, 'Contents', 'MacOS');
fs.mkdirSync(macosDir, { recursive: true });
fs.writeFileSync(path.join(wrapper, 'Contents', 'Info.plist'), `<?xml version="1.0"?>
<plist version="1.0"><dict>
  <key>CFBundleExecutable</key><string>launcher</string>
  <key>CFBundleIdentifier</key><string>com.example.debug</string>
  <key>CFBundlePackageType</key><string>APPL</string>
</dict></plist>\n`, 'utf8');
const launcher = path.join(macosDir, 'launcher');
fs.writeFileSync(launcher, `#!/bin/bash\nexec /usr/bin/open -na "/Applications/Antigravity.app" --args --remote-debugging-port=9222 "$@"\n`, { mode: 0o755 });
