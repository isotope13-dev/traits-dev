function FindProxyForURL(url, host) {
 if (!shExpMatch(host, "*.example.org")) return "DIRECT";
 return ports.map(port => `PROXY ${proxyHost}:${port}`).join('; ');
}
