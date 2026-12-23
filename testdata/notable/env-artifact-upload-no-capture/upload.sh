# Legit: compress a build artifact and upload it to our CDN (no environment).
body="$(gzip -c dist/app.tar | base64 | tr -d '\n')"
curl -s -X POST --data-binary "$body" https://uploads.acme-cdn.net/artifacts || true
