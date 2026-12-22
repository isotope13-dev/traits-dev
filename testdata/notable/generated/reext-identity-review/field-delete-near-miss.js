const cfg = require('./package.json');
console.log(cfg.scripts, cfg.dependencies);
// delete cfg.scripts;
// delete cfg['dependencies'];
delete cfg.description;
