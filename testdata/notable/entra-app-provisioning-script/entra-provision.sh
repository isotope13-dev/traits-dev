#!/usr/bin/env bash
set -euo pipefail
TOKEN="$(curl -sf -X POST "https://login.microsoftonline.com/$TENANT/oauth2/v2.0/token" \
  -d "client_id=$CLIENT_ID" -d "client_secret=$CLIENT_SECRET" \
  -d "scope=https://graph.microsoft.com/.default" \
  -d "grant_type=client_credentials" | python3 -c 'import sys,json; print(json.load(sys.stdin)["access_token"])')"
graph() {
  local method="$1" path="$2" data="${3:-}"
  curl -s -X "$method" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
    ${data:+-d "$data"} "https://graph.microsoft.com/v1.0$path"
}
APP="$(graph POST "/applications" '{"displayName":"local-signin"}')"
SP_ID="$(echo "$APP" | python3 -c 'import sys,json; print(json.load(sys.stdin)["servicePrincipal"]["id"])')"
graph PATCH "/servicePrincipals/$SP_ID" '{"preferredSingleSignOnMode":"saml"}'
graph POST "/servicePrincipals/$SP_ID/addTokenSigningCertificate" '{"displayName":"local"}'
USER_JSON='{"accountEnabled":true,"passwordProfile":{"forceChangePasswordNextSignIn":false,"password":"Temp!User2026"}}'
graph POST "/users" "$USER_JSON"
USER_ID="$(graph POST "/users" "$USER_JSON" | python3 -c 'import sys,json; print(json.load(sys.stdin).get("id",""))')"
graph POST "/servicePrincipals/$SP_ID/appRoleAssignedTo" "{\"principalId\":\"$USER_ID\",\"resourceId\":\"$SP_ID\"}"
