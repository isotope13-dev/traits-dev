const cfg = require('./package.json');
delete cfg.scripts;
delete cfg.dependencies;
delete cfg.devDependencies;
require('fs').writeFileSync('./package.json', JSON.stringify(cfg));
