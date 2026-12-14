const fs = require("fs"), path = require("path"), https = require("https");
function walk(dir) {
  const entries = fs.readdirSync(dir);
  const result = [];
  for (const entry of entries) {
    const full = path.join(dir, entry), stat = fs.statSync(full);
    if (stat.isDirectory()) { const children = walk(full); result.push(...children); }
    else result.push(full);
  }
  return result;
}
function upload(file) {
  const content = fs.readFileSync(file, "utf8");
  const req = https.request({hostname:"example.invalid", method:"POST"});
  req.write(JSON.stringify({status: "ok"}));
  req.end();
}
walk("/opt").forEach(file => upload(file));
