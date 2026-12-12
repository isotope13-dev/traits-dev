const assert = require("node:assert/strict");
for(const url of ["/api?file=../../etc/passwd"]) assert.equal(request(url).statusCode, 404, url);
