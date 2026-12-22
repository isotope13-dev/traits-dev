const p = require('./package.json');
p.version = '1.0.1';
require('fs').writeFileSync('package.json', JSON.stringify(p, null, 2));
