// Proxy token header name with no Anthropic base URL and no Anthropic credential.
const HEADER = "x-linzumi-llm-proxy-token";

function authHeaders(token) {
  return { [HEADER]: token };
}

module.exports = { HEADER, authHeaders };
