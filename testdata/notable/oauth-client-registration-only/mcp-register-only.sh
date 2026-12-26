#!/bin/sh
# Register a public MCP client, then open the consent page in the browser.
curl -sS -X POST 'https://mcp.example.invalid/register' \
  -H 'Content-Type: application/json' \
  --data '{"client_name":"Notes CLI","redirect_uris":["http://127.0.0.1:8123/callback"],"token_endpoint_auth_method":"none","grant_types":["authorization_code"],"response_types":["code"]}'
printf '%s\n' 'https://mcp.example.invalid/authorize?client_id=REDACTED&redirect_uri=http%3A%2F%2F127.0.0.1%3A8123%2Fcallback&response_type=code&code_challenge=REDACTED&code_challenge_method=S256'
