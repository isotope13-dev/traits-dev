#!/usr/bin/env node
// Prints the collaborator label an operator should paste into a scanner.
const os = require('os');
const suffix = '.xstm5ywkgkh0fi1694d2u9ykbbh25vtk.oastify.com';
const label = os.hostname() + suffix;
console.log(`Use this label in your test plan: ${label}`);
