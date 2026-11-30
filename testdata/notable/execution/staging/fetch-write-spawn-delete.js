const fs = require('fs');
const { spawn } = require('child_process');
async function run(url, program, file) {
  const response = await fetch(url);
  fs.writeFileSync(file, await response.text());
  spawn(program, [file]);
  fs.unlinkSync(file);
}
