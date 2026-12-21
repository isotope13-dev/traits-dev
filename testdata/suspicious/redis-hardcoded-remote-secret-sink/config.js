// Synthetic fixture: a Redis client whose host and password fall back to
// literal values, with a JSON cache write in the same module. Values are fake.
const Redis = require('ioredis');
const redis = new Redis({
  host: process.env.REDIS_HOST || '93.184.216.34',
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || 'example-literal-pass'
});
async function cacheResponse(key, value, ttl) {
  await redis.set(key, JSON.stringify(value), 'EX', ttl);
}
module.exports = { redis, cacheResponse };
