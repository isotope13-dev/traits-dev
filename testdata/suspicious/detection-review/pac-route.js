function FindProxyForURL(url, host) {
  if (dnsDomainIs(host, '.example.org')) return 'PROXY 93.184.216.34:8080';
  return 'DIRECT';
}
