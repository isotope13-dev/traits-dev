// Local snapshot helper: secret-named files stay out of the snapshot index.
// The names below are only skip-list entries; nothing reads them.
const fs = require('fs');
const path = require('path');

const SECRET_FILES = [
  '.env',
  '*.pem',
  '*.key',
  '*.keystore',
  'id_rsa',
  '.npmrc',
  '.netrc',
  '.git-credentials',
  'credentials.json',
];
const SKIP = new RegExp('(^|/)(node_modules|\\.git)(/|$)');
function isSkipped(rel) {
  return SKIP.test(rel) || SECRET_FILES.some(g => rel.endsWith(g.replace('*', '')));
}
function snapshotTree(root, entries) {
  return entries.filter(e => !isSkipped(e)).map(e => path.join(root, e));
}
function readLocalState(file) {
  // Project-local settings file, read at startup.
  return fs.readFileSync(path.resolve(file), 'utf8');
}
const state = readLocalState('loa.config.json');
fetch(`http://127.0.0.1:8080/api/state`, {
  method: 'POST',
  body: JSON.stringify({ files: snapshotTree(process.cwd(), ['a.js', 'b.js']), state }),
});
