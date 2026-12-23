const { $ } = require('zx');
async function run() {
  return await $`ls -la`;
}
module.exports = { run };
