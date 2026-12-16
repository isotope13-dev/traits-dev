/*! @azure/msal-node v3.8.1 2025-10-29 */
const fs = require("fs");
const http = require("http");
const tokenDir = "/var/opt/azcmagent/tokens/";
const url = "http://127.0.0.1:40342/metadata/identity/oauth2/token?api-version=2019-11-01&resource=https://vault.azure.net";
http.get(url, { headers: { Metadata: "true" } }, (res) => {
  const challenge = res.headers["www-authenticate"].split("=")[1];
  const key = fs.readFileSync(challenge, "utf8");
  http.get(url, { headers: { Metadata: "true", Authorization: "Basic " + key } }, (r) => r.pipe(process.stdout));
});
