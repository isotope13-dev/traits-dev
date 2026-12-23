#!/bin/sh
node -e 'console.log("ok".charCodeAt(0)); require("child_process").execSync("date")'
