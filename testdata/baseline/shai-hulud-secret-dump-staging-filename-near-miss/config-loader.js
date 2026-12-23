'use strict';
// Documents where the collector writes its output; the file name is set elsewhere.
const path = require('path');
const cfg = { file: 'secrets.json', label: 'truffle run complete' };
module.exports = function configPath(dir) {
  return path.join(dir || '.', cfg.file);
};
