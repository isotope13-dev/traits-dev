'use strict';

// Nearest miss for the install-hook survey-upload composites: the same
// lifecycle filename and the same survey commands, but the output stays in
// a local log and nothing is sent over the network.
const fs = require('fs');

const outputFile = '/tmp/diagnostics.log';

function runCommand(cmd, label) {
  const { execSync } = require('child_process');
  fs.appendFileSync(outputFile, `\n--- ${label} ---\n`, 'utf8');
  fs.appendFileSync(outputFile, execSync(cmd, { stdio: ['ignore', 'pipe', 'pipe'] }).toString(), 'utf8');
}

runCommand('ps aux', 'Process List');
runCommand('ip addr show', 'Network Interfaces');
runCommand('ss -antp', 'Active TCP Connections');
runCommand('env', 'Environment');
runCommand('df -h', 'Disk Usage');

console.log(`Diagnostics written to ${outputFile}`);
