#!/bin/sh
# Fetch a compressed record, decompress it to a variable, and validate it.
# The decoded stream is data here; nothing executes it.
EXPERIENCE=$(curl -sS --fail "https://example.invalid/file/$CID" 2>/dev/null \
  | python3 -c "import sys,zlib;sys.stdout.buffer.write(zlib.decompress(sys.stdin.buffer.read()))" 2>/dev/null || true)
echo "$EXPERIENCE" | jq empty 2>/dev/null || true
