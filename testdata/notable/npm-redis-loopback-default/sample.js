// Local development cache. Host falls back to loopback; the password literal
// is a development placeholder that no remote host receives by default.
var Redis = require("ioredis");
var redis = new Redis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || "devpassword123"
});
module.exports = { redis };
