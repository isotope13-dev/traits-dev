#!/usr/bin/env bash
# CI job step: throwaway CA for a localhost TLS resource probe on an ephemeral runner.
set -euo pipefail
openssl req -x509 -newkey rsa:2048 -nodes -days 1 \
  -subj '/CN=ci-resource-probe-CA' \
  -addext 'basicConstraints=critical,CA:TRUE' \
  -addext 'keyUsage=critical,keyCertSign,cRLSign' \
  -keyout "$RUNNER_TEMP/probe-ca.key" -out "$RUNNER_TEMP/probe-ca.crt"
openssl req -newkey rsa:2048 -nodes -subj '/CN=localhost' \
  -keyout "$RUNNER_TEMP/probe.key" -out "$RUNNER_TEMP/probe.csr"
printf 'basicConstraints=critical,CA:FALSE\nsubjectAltName=IP:127.0.0.1\n' > "$RUNNER_TEMP/probe.ext"
openssl x509 -req -in "$RUNNER_TEMP/probe.csr" \
  -CA "$RUNNER_TEMP/probe-ca.crt" -CAkey "$RUNNER_TEMP/probe-ca.key" \
  -CAcreateserial -days 1 -extfile "$RUNNER_TEMP/probe.ext" -out "$RUNNER_TEMP/probe.crt"
sudo install -m 0644 "$RUNNER_TEMP/probe-ca.crt" /usr/local/share/ca-certificates/ci-resource-probe-ca.crt
sudo update-ca-certificates
openssl verify -CAfile /etc/ssl/certs/ca-certificates.crt "$RUNNER_TEMP/probe.crt"
