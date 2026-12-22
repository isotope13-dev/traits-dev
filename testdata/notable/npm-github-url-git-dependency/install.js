// Setup step: installs a helper library straight from its git repository.
// There is no registry tag and no update loop, only one install.
const { execSync } = require("child_process");

execSync("npm install https://github.com/example-owner/example-helper");
