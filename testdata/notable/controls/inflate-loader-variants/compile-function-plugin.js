'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
function loadPlugin(dir, name) {
  const file = path.join(dir, name + '.js');
  const source = fs.readFileSync(file, 'utf8');
  const fn = vm.compileFunction(source, ['exports', 'require', 'module'], { filename: file });
  const mod = { exports: {} };
  fn(mod.exports, require, mod);
  return mod.exports;
}
const ICON = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
module.exports = { loadPlugin, ICON };
