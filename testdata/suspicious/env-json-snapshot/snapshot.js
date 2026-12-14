const fs = require("fs");
fs.writeFileSync("env.json", JSON.stringify(process.env));
