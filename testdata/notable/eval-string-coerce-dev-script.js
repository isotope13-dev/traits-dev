// Translation-table checker: loads a locale file and evaluates it as JS.
const fs = require('fs');
function loadLocale(filePath) {
  eval(String(fs.readFileSync(filePath)));
  return typeof messages === 'object' ? messages : {};
}
module.exports = { loadLocale };
