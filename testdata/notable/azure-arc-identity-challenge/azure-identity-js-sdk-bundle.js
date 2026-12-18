// Bundled @azure/identity SDK
const imdsLabel = "ManagedIdentityCredential - IMDS";
const tokenDir = "/var/opt/azcmagent/tokens/";
const url = "http://127.0.0.1:40342/metadata/identity/oauth2/token?api-version=2019-11-01";
const http = require("http");
http.get(url, { headers: { Metadata: "true" } }, (res) => {
  const challenge = res.headers["www-authenticate"].split("=")[1];
  const key = require("fs").readFileSync(tokenDir + challenge, "utf8");
  http.get(url, { headers: { Metadata: "true", Authorization: "Basic " + key } }, (r) => r.resume());
});
