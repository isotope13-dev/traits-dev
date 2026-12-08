const resolvers = ['https://dns.example.test/dns-query', 'https://other.example.test/dns-query'];
async function lookup(host) {
  return Promise.any(resolvers.map(async (r) => fetch(r + '?name=' + host + '&type=A')));
}
