#!/usr/bin/env bash
set -euo pipefail
dir="$(mktemp -d)"
openssl req -x509 -newkey rsa:2048 -nodes -days 7 -keyout "$dir/key.pem" -out "$dir/ca.pem" \
  -subj "/CN=api.anthropic.com" -addext "subjectAltName=DNS:api.anthropic.com"
docker run -d --name provider-mock -v "$dir:/mock:ro" app-image node /mock/server.mjs
mock_ip="$(docker inspect -f '{{.NetworkSettings.IPAddress}}' provider-mock)"
echo "127.0.0.1 api.anthropic.com" | sudo tee -a /etc/hosts
docker run --rm --add-host "api.anthropic.com:$mock_ip" -v "$dir/ca.pem:/mock/ca.pem:ro" \
  -e NODE_EXTRA_CA_CERTS=/mock/ca.pem app-image npm run onboard
