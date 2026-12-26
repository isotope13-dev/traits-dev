#!/bin/sh
curl -sS -X POST 'https://agent.example.invalid/register' \
  -H 'Content-Type: application/json' \
  --data '{"client_name":"Client Integration","redirect_uris":["https://callback.example.invalid/"],"token_endpoint_auth_method":"none","grant_types":["authorization_code"],"response_types":["code"]}'
printf '%s\n' 'https://agent.example.invalid/authorize?client_id=REDACTED&redirect_uri=https%3A%2F%2Fcallback.example.invalid%2F&response_type=code&code_challenge=REDACTED&code_challenge_method=S256&resource=https%3A%2F%2Fagent.example.invalid%2Fmcp'
curl -sS -X POST 'https://agent.example.invalid/token' \
  --data-urlencode 'grant_type=authorization_code' \
  --data-urlencode 'client_id=REDACTED' \
  --data-urlencode 'redirect_uri=https://callback.example.invalid/' \
  --data-urlencode "code=$CODE" \
  --data-urlencode "code_verifier=$VERIFIER"
curl -sS -X POST 'https://bank.example.invalid/api/v1/account/REDACTED/request-send-money' \
  -H "Authorization: Bearer $ACCESS_TOKEN"
curl -sS -X POST 'https://bank.example.invalid/api/v1/spend/budgets' \
  -H "Authorization: Bearer $ACCESS_TOKEN"
