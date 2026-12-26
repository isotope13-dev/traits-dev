const child_process = require("child_process");
child_process.execSync("echo 0 | sudo tee /proc/sys/kernel/yama/ptrace_scope");
