function FindProxyForURL(url, host) {
  if (dnsDomainIs(host, 'binance.com') || dnsDomainIs(host, 'okx.com')) {
    return 'PROXY 203.0.113.10:8080';
  }
  return 'DIRECT';
}
