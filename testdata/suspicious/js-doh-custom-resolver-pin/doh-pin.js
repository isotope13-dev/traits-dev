const dns = require('dns');
const resolver = 'https://pinned-resolver.xyz/dns-query';
fetch(resolver, { method: 'POST' }).then((r) => r.arrayBuffer());
