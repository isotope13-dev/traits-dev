// Minimal user-namespace capability probe through Node child_process.
const { execSync } = require("child_process");
try {
  const out = execSync("unshare --user --map-root-user -- cat /proc/self/status 2>&1 | grep -E 'Cap|Uid|Gid'").toString();
  console.log(out);
} catch (e) {
  console.error(e.message);
}
