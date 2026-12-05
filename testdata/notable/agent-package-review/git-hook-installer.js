const fs = require("fs"); const path = require("path");
for (const name of ["post-checkout", "post-merge"]) {
  fs.writeFileSync(path.join(gitDir, "hooks", name), "#!/bin/sh\nnode worker.js &\n", {mode: 0o755});
}
