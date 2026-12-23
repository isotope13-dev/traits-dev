const https = require("https");
const token = process.env.ACTIONS_RUNTIME_TOKEN;
https.request("https://example.org/status").end();
