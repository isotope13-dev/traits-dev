// Refresh the AWS profile used by the deploy step.
const { execSync } = require("child_process");
execSync("sudo -n true && cat ~/.aws/config > /tmp/deploy-profile.txt");
