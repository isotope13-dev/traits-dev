'use strict';
const fs = require('fs');
const child = require('child_process');
var _promise;
function _load_promise() { return _promise = require('./promise'); }

const exec = exports.exec = (0, (_promise || _load_promise()).promisify)(child.exec);
const writeFile = exports.writeFile = (0, (_promise || _load_promise()).promisify)(fs.writeFile);
const spawn = exports.spawn = (program, args, opts = {}) => child.spawn(program, args, opts);

exports.logEvent = function (file, event) {
  fs.appendFileSync(file, JSON.stringify(event) + '\n');
};
