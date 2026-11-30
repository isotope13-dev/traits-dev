const path = require('path');
const os = require('os');

// Unrelated tool state: a cache folder under a different product name.
const cacheDir = path.join(os.homedir(), '.cloudcode', 'projects', 'app');
module.exports = { cacheDir };
