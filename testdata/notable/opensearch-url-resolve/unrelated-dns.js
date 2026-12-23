const dns = require('dns');
dns.lookup('search.example', console.log);
// Reduced from the OpenSearch HTTP URL path construction helper.
function buildRequestObject(params) {
  const url = this.url;
  const request = {
    hostname: url.hostname[0] === '[' ? url.hostname.slice(1, -1) : url.hostname,
    pathname: url.pathname,
  };
  for (const key of Object.keys(params)) {
    if (key === 'path') request.pathname = resolve(request.pathname, params[key]);
  }
  return request;
}
function resolve(host, path) { return host + '/' + path; }
