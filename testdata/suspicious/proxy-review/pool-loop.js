function FindProxyForURL(url, host) {
 if (!shExpMatch(host, "*.example.org")) return "DIRECT";
 let chain = "";
 for (let port of ports) { chain += 'PROXY ' + proxyHost + ':' + port + ';'; }
 return chain;
}
