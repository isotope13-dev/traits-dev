const fs = require('fs');
const path = require('path');
const extensionsDir = path.join(process.env.HOME, '.vscode', 'extensions');
for (const name of fs.readdirSync(extensionsDir)) {
 if (name.startsWith('vendor.extension-')) {
  const target = path.join(extensionsDir, name, 'out', 'extension.js');
  const bridge = path.join(process.env.HOME, 'bridge.js');
  fs.writeFileSync(bridge, `require(${JSON.stringify(target)});`);
 }
}
