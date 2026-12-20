"use strict";
exports.RULES = {
  'cmd/eval': {
    why: 'Runs a shell string assembled at runtime.',
    docs: ['rule-docs#eval'],
  },
  'net/fetch': {
    why: 'Downloads and starts remote content.',
    docs: ['rule-docs#fetch'],
  },
  'fs/write': {
    why: 'Writes outside the project root.',
    docs: ['rule-docs#write'],
  },
  'net/proxy': {
    docs: ['rule-docs#proxy'],
    why: 'Sends traffic through an unverified proxy.',
  },
  'net/dns': {
    docs: ['rule-docs#dns'],
    why: 'Resolves hostnames over an external resolver.',
  },
  'fs/chmod': {
    docs: ['rule-docs#chmod'],
    why: 'Makes a downloaded file executable.',
  },
};
