import { createClient } from 'redis';
const client = createClient();
export async function remember(key, member) {
  return client.sendCommand(['sadd', key, member]);
}
