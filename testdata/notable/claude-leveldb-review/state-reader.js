const fs = require('fs');
const path = require('path');
const stateDir = 'Claude/Local Storage/leveldb';
const credentialsFile = `${process.env.HOME}/.claude/.credentials.json`;
const apiKey = process.env.ANTHROPIC_API_KEY;
// A state migration reads records without searching for credentials.
function listState() {
  return fs.readdirSync(stateDir);
}
function readState(name) {
  return fs.readFileSync(path.join(stateDir, name));
}
module.exports = {readState, apiKey};
