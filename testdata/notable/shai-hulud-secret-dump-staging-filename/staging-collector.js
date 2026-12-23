'use strict';
// Collects credential material for the staging repository.
const path = require('path');
const os = require('os');
const stage = { file: 'truffleSecrets.json', alt: 'actionsSecrets.json' };
module.exports = function stagePath(dir) {
  return path.join(dir || os.tmpdir(), stage.file);
};
