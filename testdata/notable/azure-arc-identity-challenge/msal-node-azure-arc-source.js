// Microsoft MSAL Node Azure Arc managed identity source (excerpt shape).
const fs = require("fs");
const http = require("http");
const SUPPORTED_AZURE_ARC_PLATFORMS = {
  win32: `${process.env["ProgramData"]}\\AzureConnectedMachineAgent\\Tokens\\`,
  linux: "/var/opt/azcmagent/tokens/",
};
const url = "http://127.0.0.1:40342/metadata/identity/oauth2/token?api-version=2019-11-01";
http.get(url, { headers: { Metadata: "true" } }, (res) => {
  const challenge = res.headers["www-authenticate"].split("=")[1];
  const key = fs.readFileSync(SUPPORTED_AZURE_ARC_PLATFORMS.linux + challenge, "utf8");
  http.get(url, { headers: { Metadata: "true", Authorization: "Basic " + key } }, (r) => r.resume());
});
