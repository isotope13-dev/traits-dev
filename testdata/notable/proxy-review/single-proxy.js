function FindProxyForURL(url, host) {
 if (!shExpMatch(host, "*.example.org")) return "DIRECT";
 return `PROXY ${proxyHost}:${port}`;
}
