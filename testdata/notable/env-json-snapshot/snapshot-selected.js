const fs = require("fs");
fs.writeFileSync("env.json", JSON.stringify({PATH: process.env.PATH}));
