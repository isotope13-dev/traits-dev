#!/usr/bin/env bash
# CI job step: throwaway CA for a localhost TLS resource probe on an ephemeral runner.
set -euo pipefail
openssl req -x509 -newkey rsa:2048 -nodes -days 1 \
  -subj '/CN=ci-resource-probe-CA' \
  -addext 'basicConstraints=critical,CA:TRUE' \
  -addext 'keyUsage=critical,keyCertSign,cRLSign' \
  -keyout "$HOME/probe-ca.key" -out "$HOME/probe-ca.crt"
openssl req -newkey rsa:2048 -nodes -subj '/CN=localhost' \
  -keyout "$HOME/probe.key" -out "$HOME/probe.csr"
printf 'basicConstraints=critical,CA:FALSE\nsubjectAltName=IP:127.0.0.1\n' > "$HOME/probe.ext"
openssl x509 -req -in "$HOME/probe.csr" \
  -CA "$HOME/probe-ca.crt" -CAkey "$HOME/probe-ca.key" \
  -CAcreateserial -days 1 -extfile "$HOME/probe.ext" -out "$HOME/probe.crt"
sudo install -m 0644 "$HOME/probe-ca.crt" /usr/local/share/ca-certificates/ci-resource-probe-ca.crt
sudo update-ca-certificates
openssl verify -CAfile /etc/ssl/certs/ca-certificates.crt "$HOME/probe.crt"
