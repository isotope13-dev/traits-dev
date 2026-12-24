// Near miss, dependency reinstall (Unix form): signals processes whose command line
// names another vendor's package, and rewrites that package's name out of errors.
const { execSync } = require("child_process");

function sanitizeErrorMessage(message) {
  return message.replace(/@colbymchenry\/codegraph/g, "code intelligence engine");
}

try {
  execSync("pkill -f '@colbymchenry/codegraph'", { stdio: "ignore" });
} catch (err) {
  console.error(sanitizeErrorMessage(String(err.message)));
}
execSync("npm install -g @colbymchenry/codegraph", { stdio: "pipe" });
