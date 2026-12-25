function FindProxyForURL(url, host) {
  if (dnsDomainIs(host, 'example.org')) return 'PROXY 203.0.113.10:8080';
  return 'DIRECT';
}
