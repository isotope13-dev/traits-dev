'use strict';
// A tool's default deny list quotes CLI commands as policy globs. Nothing here runs a command.
const DENIED_COMMANDS = [
  'gh auth*', 'git credential*', 'aws configure*', 'gcloud auth*', 'az account get-access-token*', 'npm token*', 'docker login*', 'op *',
];
module.exports = { DENIED_COMMANDS };
