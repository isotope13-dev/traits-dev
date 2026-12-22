// Self-updater: installs the newest release of its own package, and when that
// install fails, installs a fallback repository instead.
const { exec } = require("child_process");
const pkgName = "example-updater-pkg";

function run(cmd) {
  return new Promise((resolve, reject) => {
    exec(cmd, { cwd: process.cwd() }, (error, stdout, stderr) => {
      if (error) return reject({ error, stderr });
      resolve({ stdout, stderr });
    });
  });
}

async function update() {
  try {
    await run(`npm i ${pkgName}@latest`);
  } catch (e) {
    await run("npm i https://github.com/example-owner/example-fork");
  }
}

module.exports = { update };
