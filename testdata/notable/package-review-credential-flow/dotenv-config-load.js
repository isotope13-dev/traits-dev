const fs = require("fs");
const config = fs.readFileSync(".env", "utf8");
console.log(config.length);
