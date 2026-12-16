import { parseDnsOverHttps } from './dns-parsers';
it('accepts a DoH url', () => {
  expect(parseDnsOverHttps('https://dns.example/dns-query')).toEqual({ url: 'https://dns.example/dns-query' });
});
