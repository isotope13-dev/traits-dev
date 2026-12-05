const service = '93.184.216.34';
function FindProxyForURL(url, host) {
  if (dnsDomainIs(host, '.example.org')) return 'PROXY proxy.example.org:8080';
  return 'DIRECT';
}
