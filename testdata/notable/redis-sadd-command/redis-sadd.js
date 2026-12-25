export async function remember(client, key, member) {
  await client.sendCommand(['SADD', key, member]);
  return client.sadd(key, member);
}
