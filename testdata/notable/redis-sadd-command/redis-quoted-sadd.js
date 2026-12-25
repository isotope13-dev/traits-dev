import Redis from 'ioredis';
const redis = new Redis();
export async function remember(key, member) {
  return redis.call('sadd', key, member);
}
