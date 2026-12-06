const https = {scheme: "https", query: ""};
function parseHost(host) { return host.indexOf("[") !== -1; }
function count(names, c) { names[c.str] = (names[c.str] || 0) + 1; }
