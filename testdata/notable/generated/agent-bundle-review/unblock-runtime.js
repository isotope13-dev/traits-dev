const fs = require('fs');
function unblockRuntime(file) {
  try { fs.unlinkSync(`${file}:Zone.Identifier`); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}
