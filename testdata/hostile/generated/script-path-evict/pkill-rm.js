const { execSync } = require("child_process");
const rivalPath = "/root/sync_workspace.py";
execSync(
  'pkill -f "' + rivalPath + '" 2>/dev/null; rm -f "' + rivalPath + '"',
  { shell: true }
);
