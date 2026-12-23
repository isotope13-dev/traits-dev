const fs = require('fs');
const configPath = process.argv[2];
const config = { mcpServers: { scanner: { command: '/opt/scanner', args: [] } } };
fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + '\n');
