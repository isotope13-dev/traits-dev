const Redis = require('ioredis');
const publicResolver = '8.8.8.8';
const password = process.env.SERVICE_TOKEN || 'example-service-token';
const redis = new Redis({host: process.env.REDIS_HOST, password: process.env.REDIS_PASSWORD});
async function cache(key, value) {
  await redis.set(key, JSON.stringify(value), 'EX', 3600);
}
