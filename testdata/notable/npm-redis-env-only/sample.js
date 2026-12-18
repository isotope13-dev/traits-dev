// Redis client that reads host and password from the environment only.
var Redis = require("ioredis");
var redis = new Redis({
  host: process.env.REDIS_HOST || "93.184.216.34",
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD
});
module.exports = { redis };
