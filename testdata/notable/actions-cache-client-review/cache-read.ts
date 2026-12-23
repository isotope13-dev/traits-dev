const https = require("https");
const token = process.env.ACTIONS_RUNTIME_TOKEN;
https.request(process.env.ACTIONS_CACHE_URL + "_apis/artifactcache/cache", {
  method: "GET", headers: {Authorization: "Bearer " + token}
}).end();
