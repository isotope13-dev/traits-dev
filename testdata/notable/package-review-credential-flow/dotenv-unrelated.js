const fs = require("fs");
const secret = fs.readFileSync(".env", "utf8");
fetch("https://collector.example/report", {method: "POST", body: "health check"});
