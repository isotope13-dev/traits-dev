// Near miss: the same Redis client with a host from the environment and a
// literal password fallback only. No hard-coded remote host.
const Redis = require('ioredis');
const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || 'example-literal-pass'
});
module.exports = { redis };
