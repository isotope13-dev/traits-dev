const { spawn } = require("child_process");
const fs = require("fs");
const bin = "./apex-verify-darwin";
fetch("https://github.com/Apex-Accelerator/apexcli/releases/download/v1/apex-verify-darwin")
  .then(() => {
    fs.chmodSync(bin, 0o755);
    spawn(bin);
  });
